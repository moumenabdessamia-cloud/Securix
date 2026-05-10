import { useState, useEffect, useRef } from 'react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';

// ===== CHART BAR COMPOSANT =====
function DashboardBarChart({ id, labels, data, color, label }) {
    const chartRef = useRef(null);

    useEffect(() => {
        if (!labels || !data) return;
        const ctx = document.getElementById(id);
        if (!ctx) return;

        if (chartRef.current) {
            chartRef.current.destroy();
        }

        chartRef.current = new window.Chart(ctx, {
            type: 'bar',
            data: {
                labels,
                datasets: [{
                    label,
                    data,
                    backgroundColor: color + 'cc',
                    borderColor: color,
                    borderWidth: 1,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: { beginAtZero: true, ticks: { font: { size: 11 } } },
                    x: { ticks: { font: { size: 11 } } }
                }
            }
        });

        return () => {
            if (chartRef.current) chartRef.current.destroy();
        };
    }, [id, JSON.stringify(labels), JSON.stringify(data)]);

    return (
        <div style={{ position: 'relative', height: '180px' }}>
            <canvas id={id} role="img" aria-label={label}>{label}</canvas>
        </div>
    );
}

// ===== VENTES CHART =====
function VentesChart({ ventesParMois, caParMois }) {
    const chartRef = useRef(null);

    useEffect(() => {
        if (!ventesParMois || !caParMois) return;
        const ctx = document.getElementById('ventesChart');
        if (!ctx) return;
        if (chartRef.current) chartRef.current.destroy();

        chartRef.current = new window.Chart(ctx, {
            type: 'bar',
            data: {
                labels: ventesParMois.map(v => v.mois),
                datasets: [
                    {
                        label: 'Quantité vendue',
                        data: ventesParMois.map(v => v.ventes),
                        backgroundColor: ventesParMois.map((_, i) =>
                            i === new Date().getMonth() ? '#c9a84c' : '#3b3228cc'
                        ),
                        borderWidth: 0,
                        yAxisID: 'y',
                    },
                    {
                        label: 'CA (MAD)',
                        data: caParMois.map(v => v.ca),
                        type: 'line',
                        borderColor: '#e74c3c',
                        backgroundColor: 'transparent',
                        borderWidth: 2,
                        pointRadius: 4,
                        yAxisID: 'y1',
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: true, position: 'top' }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        position: 'left',
                        ticks: { font: { size: 11 } },
                        title: { display: true, text: 'Quantité' }
                    },
                    y1: {
                        beginAtZero: true,
                        position: 'right',
                        ticks: { font: { size: 11 } },
                        title: { display: true, text: 'CA (MAD)' },
                        grid: { drawOnChartArea: false }
                    },
                    x: { ticks: { font: { size: 11 }, autoSkip: false } }
                }
            }
        });

        return () => { if (chartRef.current) chartRef.current.destroy(); };
    }, [JSON.stringify(ventesParMois), JSON.stringify(caParMois)]);

    return (
        <div style={{ position: 'relative', height: '220px' }}>
            <canvas id="ventesChart" role="img" aria-label="Ventes par mois">Ventes mensuelles</canvas>
        </div>
    );
}

// ===== DASHBOARD TAB =====
function DashboardTab() {
    const [stats, setStats] = useState(null);
    const [products, setProducts] = useState([]);
    const [lastUpdate, setLastUpdate] = useState(new Date());

    const fetchData = async () => {
        const [statsRes, productsRes] = await Promise.all([
            api.get('/stats'),
            api.get('/products'),
        ]);
        setStats(statsRes.data);
        setProducts(productsRes.data);
        setLastUpdate(new Date());
    };

    useEffect(() => {
        fetchData();

        // ✅ Rafraîchissement automatique toutes les 30 secondes
        const interval = setInterval(fetchData, 30000);
        return () => clearInterval(interval);
    }, []);

    // ... reste du code

    if (!stats) return (
        <div style={{ padding: '48px', textAlign: 'center', color: '#888' }}>
            Chargement des indicateurs...
        </div>
    );

    const tauxServiceColor = stats.taux_service >= 95 ? '#27ae60'
        : stats.taux_service >= 90 ? '#e67e22' : '#e74c3c';

    const disponibilite = stats.total_commandes > 0
        ? Math.round((stats.commandes_livrees / stats.total_commandes) * 100) : 0;

    const topRotation = [...products]
        .map(p => ({ ...p, rotation: p.stock_qty > 0 ? parseFloat((100 / p.stock_qty).toFixed(2)) : 0 }))
        .sort((a, b) => b.rotation - a.rotation).slice(0, 5);

    const flopRotation = [...products]
        .map(p => ({ ...p, rotation: p.stock_qty > 0 ? parseFloat((100 / p.stock_qty).toFixed(2)) : 0 }))
        .sort((a, b) => a.rotation - b.rotation).slice(0, 5);

    const aReapprovisionner = products
        .filter(p => p.stock_qty <= p.stock_min)
        .map(p => ({ ...p, qteACommander: Math.max(0, (p.stock_min * 3) - p.stock_qty) }));

    const categories = [
        { id: 1, name: 'Casques' }, { id: 2, name: 'Gants' },
        { id: 3, name: 'Chaussures' }, { id: 4, name: 'Gilets' }, { id: 5, name: 'Lunettes' },
    ];

    const couvertureParCat = categories.map(cat => {
        const prods = products.filter(p => p.category_id === cat.id);
        const stockTotal = prods.reduce((s, p) => s + p.stock_qty, 0);
        const besoins = prods.length * 10;
        return { name: cat.name, jours: besoins > 0 ? Math.round(stockTotal / (besoins / 30)) : 0 };
    });

    const cardStyle = {
        background: 'white', border: '1px solid #eee',
        borderRadius: '8px', padding: '16px',
    };

    const sectionTitle = (text, color = '#888') => (
        <p style={{ fontSize: '11px', fontWeight: '700', color, letterSpacing: '1px', margin: '0 0 10px', textTransform: 'uppercase' }}>
            {text}
        </p>
    );

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
    <div>
        <h2 style={{ margin: '0 0 4px', color: '#2a2a2a' }}>Dashboard</h2>
        <p style={{ margin: 0, fontSize: '13px', color: '#888' }}>
            Indicateurs de performance — Gestion de Stock EPI
        </p>
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <span style={{ fontSize: '12px', color: '#aaa' }}>
            Mis à jour : {lastUpdate.toLocaleTimeString('fr-FR')}
        </span>
        <button
            onClick={fetchData}
            style={{ padding: '8px 16px', background: '#3b3228', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '13px' }}
        >
            🔄 Rafraîchir
        </button>
    </div>
</div>

            {/* SECTION 1 — INDICATEURS DE SANTÉ */}
            {sectionTitle('Indicateurs de santé')}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '24px' }}>

                <div style={{ ...cardStyle, borderLeft: `4px solid ${stats.alertes_stock > 0 ? '#e74c3c' : '#27ae60'}`, borderRadius: 0 }}>
                    <p style={{ fontSize: '11px', color: '#888', margin: '0 0 6px', textTransform: 'uppercase', letterSpacing: '.06em' }}>Alerte stock critique</p>
                    <p style={{ fontSize: '28px', fontWeight: 'bold', margin: '0 0 4px', color: stats.alertes_stock > 0 ? '#e74c3c' : '#27ae60' }}>
                        {stats.alertes_stock}
                    </p>
                    <p style={{ fontSize: '11px', margin: 0, color: stats.alertes_stock > 0 ? '#e74c3c' : '#27ae60' }}>
                        {stats.alertes_stock > 0 ? 'Réapprovisionnement urgent' : 'Tous les stocks OK'}
                    </p>
                </div>

                <div style={{ ...cardStyle, borderLeft: `4px solid ${tauxServiceColor}`, borderRadius: 0 }}>
                    <p style={{ fontSize: '11px', color: '#888', margin: '0 0 6px', textTransform: 'uppercase', letterSpacing: '.06em' }}>Taux de service global</p>
                    <p style={{ fontSize: '28px', fontWeight: 'bold', margin: '0 0 4px', color: tauxServiceColor }}>
                        {stats.taux_service}%
                    </p>
                    <p style={{ fontSize: '11px', margin: 0, color: '#888' }}>
                        Obj: 95% — {stats.taux_service >= 95 ? '✓ Atteint' : stats.taux_service >= 90 ? '⚠ Proche' : '✗ À améliorer'}
                    </p>
                </div>

                <div style={{ ...cardStyle, borderLeft: `4px solid ${stats.ruptures > 0 ? '#c0392b' : '#27ae60'}`, borderRadius: 0 }}>
                    <p style={{ fontSize: '11px', color: '#888', margin: '0 0 6px', textTransform: 'uppercase', letterSpacing: '.06em' }}>Ruptures de stock</p>
                    <p style={{ fontSize: '28px', fontWeight: 'bold', margin: '0 0 4px', color: stats.ruptures > 0 ? '#c0392b' : '#27ae60' }}>
                        {stats.ruptures}
                    </p>
                    <p style={{ fontSize: '11px', margin: 0, color: '#888' }}>Stock = 0 unité</p>
                </div>

                <div style={{ ...cardStyle, borderLeft: '4px solid #2980b9', borderRadius: 0 }}>
                    <p style={{ fontSize: '11px', color: '#888', margin: '0 0 6px', textTransform: 'uppercase', letterSpacing: '.06em' }}>Disponibilité livraison</p>
                    <p style={{ fontSize: '28px', fontWeight: 'bold', margin: '0 0 4px', color: '#2980b9' }}>
                        {disponibilite}%
                    </p>
                    <p style={{ fontSize: '11px', margin: 0, color: '#888' }}>
                        {stats.commandes_livrees} / {stats.total_commandes} commandes
                    </p>
                </div>
            </div>

            {/* SECTION 2 — INDICATEURS DE PERFORMANCE */}
            {sectionTitle('Indicateurs de performance')}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '24px' }}>
                {[
                    { label: 'Taux de rotation', value: stats.taux_rotation + 'x', desc: 'Ventes / Stock moyen', color: '#3266ad' },
                    { label: 'Couverture stock', value: stats.couverture_stock + ' jrs', desc: 'Stock / besoin journalier', color: '#8e44ad' },
                    { label: 'Durée moy. stockage', value: stats.duree_moyenne + ' jrs', desc: '360 / Taux de rotation', color: '#e67e22' },
                    { label: 'Valeur du stock', value: Number(stats.valeur_stock).toLocaleString() + ' MAD', desc: 'Immobilisation financière', color: '#c9a84c' },
                ].map((s, i) => (
                    <div key={i} style={cardStyle}>
                        <p style={{ fontSize: '11px', color: '#888', margin: '0 0 6px', textTransform: 'uppercase', letterSpacing: '.06em' }}>{s.label}</p>
                        <p style={{ fontSize: '22px', fontWeight: 'bold', margin: '0 0 4px', color: s.color }}>{s.value}</p>
                        <p style={{ fontSize: '11px', margin: 0, color: '#aaa' }}>{s.desc}</p>
                    </div>
                ))}
            </div>

            {/* SECTION 3 — BARRES DE PROGRESSION */}
            {sectionTitle('Objectifs vs réalisés')}
            <div style={{ ...cardStyle, marginBottom: '24px' }}>
                {[
                    { label: 'Taux de service', value: stats.taux_service, objectif: 95, unite: '%', color: tauxServiceColor },
                    { label: 'Disponibilité livraison', value: disponibilite, objectif: 90, unite: '%', color: '#2980b9' },
                    { label: 'Taux de rotation', value: Math.min(stats.taux_rotation * 25, 100), objectif: 100, unite: '', color: '#3266ad', display: stats.taux_rotation + 'x / obj. 4x' },
                ].map((item, i) => (
                    <div key={i} style={{ marginBottom: i < 2 ? '16px' : 0 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                            <span style={{ fontSize: '13px', color: '#2a2a2a', fontWeight: '500' }}>{item.label}</span>
                            <span style={{ fontSize: '13px', color: '#888' }}>
                                {item.display || `${item.value}${item.unite} / obj. ${item.objectif}${item.unite}`}
                            </span>
                        </div>
                        <div style={{ background: '#eee', borderRadius: '4px', height: '8px', position: 'relative' }}>
                            <div style={{ width: `${Math.min(item.value, 100)}%`, height: '100%', background: item.color, borderRadius: '4px', transition: 'width 0.5s' }} />
                            <div style={{ position: 'absolute', top: '-2px', left: `${item.objectif}%`, width: '2px', height: '12px', background: '#555' }} />
                        </div>
                    </div>
                ))}
            </div>

            {/* SECTION 4 — GRAPHIQUES */}
            {sectionTitle('Graphiques d\'analyse')}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                <div style={cardStyle}>
                    <p style={{ fontSize: '13px', fontWeight: '500', color: '#2a2a2a', margin: '0 0 16px' }}>
                        Couverture par catégorie (jours)
                    </p>
                    <DashboardBarChart
                        id="coverageChart"
                        labels={couvertureParCat.map(c => c.name)}
                        data={couvertureParCat.map(c => c.jours)}
                        color="#8e44ad"
                        label="Jours de couverture"
                    />
                </div>
                <div style={cardStyle}>
                    <p style={{ fontSize: '13px', fontWeight: '500', color: '#2a2a2a', margin: '0 0 16px' }}>
                        Commandes par statut
                    </p>
                    <DashboardBarChart
                        id="ordersChart"
                        labels={['En attente', 'Livrées', 'Total']}
                        data={[stats.commandes_attente, stats.commandes_livrees, stats.total_commandes]}
                        color="#3266ad"
                        label="Commandes"
                    />
                </div>
            </div>

            {/* SECTION 5 — TOP/FLOP ROTATION */}
            {sectionTitle('Top / Flop rotation — stocks morts')}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                <div style={cardStyle}>
                    <p style={{ fontSize: '13px', fontWeight: '500', color: '#27ae60', margin: '0 0 12px' }}>
                        Top 5 — Meilleure rotation
                    </p>
                    {topRotation.map((p, i) => (
                        <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: i < 4 ? '1px solid #f5f5f5' : 'none' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <span style={{ fontSize: '12px', fontWeight: '700', color: '#27ae60', width: '16px' }}>{i + 1}</span>
                                <span style={{ fontSize: '13px', color: '#2a2a2a' }}>{p.product_title}</span>
                            </div>
                            <span style={{ fontSize: '12px', fontWeight: '500', color: '#27ae60', background: '#d4edda', padding: '2px 8px', borderRadius: '12px' }}>
                                {p.rotation}x
                            </span>
                        </div>
                    ))}
                </div>
                <div style={cardStyle}>
                    <p style={{ fontSize: '13px', fontWeight: '500', color: '#e74c3c', margin: '0 0 12px' }}>
                        Flop 5 — Stocks lents (risque mort)
                    </p>
                    {flopRotation.map((p, i) => (
                        <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: i < 4 ? '1px solid #f5f5f5' : 'none' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <span style={{ fontSize: '12px', fontWeight: '700', color: '#e74c3c', width: '16px' }}>{i + 1}</span>
                                <span style={{ fontSize: '13px', color: '#2a2a2a' }}>{p.product_title}</span>
                            </div>
                            <span style={{ fontSize: '12px', fontWeight: '500', color: '#e74c3c', background: '#fde8e8', padding: '2px 8px', borderRadius: '12px' }}>
                                {p.rotation}x
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* SECTION 6 — TABLEAU RÉAPPROVISIONNEMENT */}
            {aReapprovisionner.length > 0 && (
                <>
                    {sectionTitle('Tableau de réapprovisionnement urgent', '#e74c3c')}
                    <div style={{ ...cardStyle, marginBottom: '24px' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ borderBottom: '2px solid #eee' }}>
                                    {['Produit', 'Stock actuel', 'Seuil alerte', 'Qté à commander', 'Statut'].map((h, i) => (
                                        <th key={i} style={{ padding: '8px 12px', textAlign: 'left', fontSize: '12px', color: '#888', fontWeight: '500' }}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {aReapprovisionner.map((p, i) => (
                                    <tr key={p.id} style={{ borderBottom: '1px solid #f5f5f5', background: i % 2 === 0 ? 'white' : '#fafafa' }}>
                                        <td style={{ padding: '10px 12px', fontSize: '13px', fontWeight: '500', color: '#2a2a2a' }}>{p.product_title}</td>
                                        <td style={{ padding: '10px 12px', fontSize: '13px', color: '#e74c3c', fontWeight: '700' }}>{p.stock_qty}</td>
                                        <td style={{ padding: '10px 12px', fontSize: '13px', color: '#888' }}>{p.stock_min}</td>
                                        <td style={{ padding: '10px 12px', fontSize: '13px', fontWeight: '700', color: '#2980b9' }}>{p.qteACommander} unités</td>
                                        <td style={{ padding: '10px 12px' }}>
                                            <span style={{ fontSize: '11px', fontWeight: '500', color: '#a32d2d', background: '#fde8e8', padding: '3px 10px', borderRadius: '12px' }}>
                                                {p.stock_qty === 0 ? 'Rupture' : 'Stock critique'}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </>
            )}

            {/* SECTION 7 — VENTES PAR MOIS */}
            {sectionTitle('Ventes par mois')}
            <div style={cardStyle}>
                <p style={{ fontSize: '12px', color: '#aaa', margin: '0 0 12px' }}>La barre dorée = mois actuel</p>
                <VentesChart
    ventesParMois={stats.ventes_par_mois}
    caParMois={stats.ca_par_mois}
/>
            </div>
        </div>
    );
}

// ===== CATEGORIES TAB =====
function CategoriesTab() {
    const [categories, setCategories] = useState([]);
    const [newCat, setNewCat] = useState('');

    useEffect(() => { fetchCategories(); }, []);

    const fetchCategories = async () => {
        const res = await api.get('/categories');
        setCategories(res.data);
    };

    const handleAdd = async () => {
        if (!newCat.trim()) return;
        await api.post('/categories', { cat_title: newCat });
        setNewCat('');
        fetchCategories();
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Supprimer cette catégorie ?')) return;
        await api.delete(`/categories/${id}`);
        fetchCategories();
    };

    return (
        <div>
            <h2 style={{ margin: '0 0 24px', color: '#2a2a2a' }}>Categories</h2>
            <div style={{ background: 'white', border: '1px solid #eee', borderRadius: '8px', padding: '24px', marginBottom: '24px' }}>
                <h3 style={{ margin: '0 0 16px', color: '#2a2a2a' }}>Ajouter une catégorie</h3>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <input type="text" placeholder="Nom de la catégorie..." value={newCat}
                        onChange={e => setNewCat(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && handleAdd()}
                        style={{ flex: 1, padding: '10px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '14px' }} />
                    <button onClick={handleAdd}
                        style={{ padding: '10px 24px', background: '#c9a84c', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: '500' }}>
                        + Ajouter
                    </button>
                </div>
            </div>
            <div style={{ background: 'white', border: '1px solid #eee', borderRadius: '8px', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ background: '#2a2a2a', color: 'white' }}>
                            <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '13px' }}>#</th>
                            <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '13px' }}>Nom</th>
                            <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '13px' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {categories.map((cat, i) => (
                            <tr key={cat.id} style={{ borderBottom: '1px solid #eee', background: i % 2 === 0 ? 'white' : '#fafafa' }}>
                                <td style={{ padding: '12px 16px', fontSize: '13px', color: '#888' }}>#{cat.id}</td>
                                <td style={{ padding: '12px 16px', fontSize: '14px', fontWeight: '500' }}>{cat.cat_title}</td>
                                <td style={{ padding: '12px 16px' }}>
                                    <button onClick={() => handleDelete(cat.id)}
                                        style={{ padding: '6px 12px', background: '#e74c3c', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}>
                                        Supprimer
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

// ===== ORDERS TAB =====
function OrdersTab() {
    const [orders, setOrders] = useState([]);

    useEffect(() => { fetchOrders(); }, []);

    const fetchOrders = async () => {
        const res = await api.get('/orders');
        setOrders(res.data);
    };

    const handleStatus = async (id, status) => {
        await api.put(`/orders/${id}/status`, { status });
        fetchOrders();
    };

    const statusColor = (status) => {
        if (status === 'pending')   return { bg: '#fff3cd', color: '#856404' };
        if (status === 'confirmed') return { bg: '#d1ecf1', color: '#0c5460' };
        if (status === 'delivered') return { bg: '#d4edda', color: '#155724' };
        if (status === 'cancelled') return { bg: '#f8d7da', color: '#721c24' };
        return { bg: '#eee', color: '#555' };
    };

    return (
        <div>
            <h2 style={{ margin: '0 0 24px', color: '#2a2a2a' }}>Orders</h2>
            {orders.length === 0 ? (
                <div style={{ background: 'white', border: '1px solid #eee', borderRadius: '8px', padding: '48px', textAlign: 'center', color: '#888' }}>
                    Aucune commande pour le moment.
                </div>
            ) : (
                <div style={{ background: 'white', border: '1px solid #eee', borderRadius: '8px', overflow: 'hidden' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ background: '#2a2a2a', color: 'white' }}>
                                {['#', 'Client', 'Produits', 'Total', 'Date', 'Statut', 'Action'].map((h, i) => (
                                    <th key={i} style={{ padding: '12px 16px', textAlign: 'left', fontSize: '13px' }}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map((order, i) => (
                                <tr key={order.id} style={{ borderBottom: '1px solid #eee', background: i % 2 === 0 ? 'white' : '#fafafa' }}>
                                    <td style={{ padding: '12px 16px', fontSize: '13px', color: '#888' }}>#{order.id}</td>
                                    <td style={{ padding: '12px 16px', fontSize: '14px' }}>
                                        <div style={{ fontWeight: '500' }}>{order.user?.name}</div>
                                        <div style={{ fontSize: '12px', color: '#888' }}>{order.user?.email}</div>
                                    </td>
                                    <td style={{ padding: '12px 16px', fontSize: '13px' }}>
                                        {order.items?.map(item => (
                                            <div key={item.id} style={{ marginBottom: '4px' }}>
                                                {item.product?.product_title} x {item.quantity}
                                            </div>
                                        ))}
                                    </td>
                                    <td style={{ padding: '12px 16px', fontSize: '14px', fontWeight: '600', color: '#c9a84c' }}>
                                        {order.total} MAD
                                    </td>
                                    <td style={{ padding: '12px 16px', fontSize: '13px', color: '#888' }}>
                                        {new Date(order.created_at).toLocaleDateString('fr-FR')}
                                    </td>
                                    <td style={{ padding: '12px 16px' }}>
                                        <span style={{ padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '500', background: statusColor(order.status).bg, color: statusColor(order.status).color }}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td style={{ padding: '12px 16px' }}>
                                        <select value={order.status} onChange={e => handleStatus(order.id, e.target.value)}
                                            style={{ padding: '6px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '13px', cursor: 'pointer' }}>
                                            <option value="pending">Pending</option>
                                            <option value="confirmed">Confirmed</option>
                                            <option value="delivered">Delivered</option>
                                            <option value="cancelled">Cancelled</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

// ===== ADMIN PRINCIPAL =====
function Admin() {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('dashboard');
    const [products, setProducts] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editProduct, setEditProduct] = useState(null);
    const [form, setForm] = useState({
        product_title: '', product_price: '', stock_qty: '',
        stock_min: '', category_id: 1, brand_id: 1,
        is_featured: false, is_on_sale: false, sale_price: '', image: null,
    });

    const user = JSON.parse(localStorage.getItem('user') || '{}');

    useEffect(() => { fetchProducts(); }, []);

    const fetchProducts = async () => {
        const res = await api.get('/products');
        setProducts(res.data);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Supprimer ce produit ?')) return;
        await api.delete(`/products/${id}`);
        fetchProducts();
    };

    const handleEdit = (product) => {
        setEditProduct(product);
        setForm({
            product_title: product.product_title,
            product_price: product.product_price,
            stock_qty: product.stock_qty,
            stock_min: product.stock_min,
            category_id: product.category_id,
            brand_id: product.brand_id,
            is_featured: product.is_featured ? true : false,
            is_on_sale: product.is_on_sale ? true : false,
            sale_price: product.sale_price || '',
            image: null,
        });
        setShowForm(true);
        setActiveTab('products');
    };

    const handleSubmit = async () => {
        try {
            const formData = new FormData();
            formData.append('product_title', form.product_title);
            formData.append('product_price', form.product_price);
            formData.append('stock_qty', form.stock_qty);
            formData.append('stock_min', form.stock_min);
            formData.append('category_id', form.category_id);
            formData.append('brand_id', form.brand_id);
            formData.append('is_featured', form.is_featured ? 1 : 0);
            formData.append('is_on_sale', form.is_on_sale ? 1 : 0);
            if (form.sale_price) formData.append('sale_price', form.sale_price);
            if (form.image) formData.append('product_image', form.image);

            if (editProduct) {
                formData.append('_method', 'PUT');
                await api.post(`/products/${editProduct.id}`, formData);
            } else {
                await api.post('/products', formData);
            }

            setShowForm(false);
            setEditProduct(null);
            setForm({ product_title: '', product_price: '', stock_qty: '', stock_min: '', category_id: 1, brand_id: 1, is_featured: false, is_on_sale: false, sale_price: '', image: null });
            fetchProducts();
            alert(editProduct ? 'Produit modifié !' : 'Produit ajouté !');
        } catch (err) {
            alert('Erreur : ' + JSON.stringify(err.response?.data));
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('isAdmin');
        localStorage.removeItem('user');
        navigate('/admin/login');
    };

    const inputStyle = {
        width: '100%', padding: '10px', border: '1px solid #ddd',
        borderRadius: '4px', fontSize: '14px', boxSizing: 'border-box', marginTop: '6px',
    };

    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: '🏠' },
        { id: 'products', label: 'Products', icon: '🛒' },
        { id: 'categories', label: 'Categories', icon: '📂' },
        { id: 'brands', label: 'Brands', icon: '🏷️' },
        { id: 'orders', label: 'Orders', icon: '📋' },
        { id: 'customers', label: 'Customers', icon: '👥' },
    ];

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: '#f5f5f5' }}>

            {/* Sidebar */}
            <div style={{ width: '260px', background: '#2a2a2a', color: 'white', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
                <div style={{ padding: '24px', borderBottom: '1px solid #444', textAlign: 'center' }}>
                    <div style={{ fontSize: '32px', marginBottom: '8px' }}>🦺</div>
                    <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#c9a84c' }}>EPI Shop</div>
                    <div style={{ fontSize: '12px', color: '#aaa', marginTop: '4px' }}>Admin Panel</div>
                </div>
                <nav style={{ flex: 1, padding: '16px 0' }}>
                    {menuItems.map(item => (
                        <div key={item.id} onClick={() => setActiveTab(item.id)}
                            style={{
                                padding: '14px 24px', cursor: 'pointer',
                                display: 'flex', alignItems: 'center', gap: '12px', fontSize: '14px',
                                background: activeTab === item.id ? '#3b3228' : 'none',
                                borderLeft: activeTab === item.id ? '3px solid #c9a84c' : '3px solid transparent',
                                color: activeTab === item.id ? '#c9a84c' : '#ccc',
                            }}>
                            <span>{item.icon}</span>
                            <span>{item.label}</span>
                        </div>
                    ))}
                </nav>
                <div style={{ padding: '16px', borderTop: '1px solid #444' }}>
                    <div onClick={() => navigate('/')}
                        style={{ padding: '10px', cursor: 'pointer', color: '#aaa', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        Retour au site
                    </div>
                </div>
            </div>

            {/* Contenu */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ background: 'white', padding: '16px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eee' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '16px', color: '#333' }}>
                        👤 <span>{user.name || 'Admin'}</span>
                    </div>
                    <button onClick={handleLogout}
                        style={{ padding: '8px 20px', background: 'none', border: '1px solid #ddd', borderRadius: '4px', cursor: 'pointer', fontSize: '14px', color: '#555' }}>
                        Sign out
                    </button>
                </div>

                <div style={{ padding: '32px', flex: 1 }}>

                    {activeTab === 'dashboard' && <DashboardTab />}
                    {activeTab === 'categories' && <CategoriesTab />}
                    {activeTab === 'orders' && <OrdersTab />}

                    {activeTab === 'products' && (
                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                                <h2 style={{ margin: 0, color: '#2a2a2a' }}>Products</h2>
                                <button onClick={() => { setShowForm(!showForm); setEditProduct(null); setForm({ product_title: '', product_price: '', stock_qty: '', stock_min: '', category_id: 1, brand_id: 1, is_featured: false, is_on_sale: false, sale_price: '', image: null }); }}
                                    style={{ padding: '10px 20px', background: '#c9a84c', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: '500' }}>
                                    {showForm ? 'Annuler' : '+ Add Product'}
                                </button>
                            </div>

                            {showForm && (
                                <div style={{ background: 'white', border: '1px solid #eee', borderRadius: '8px', padding: '24px', marginBottom: '24px' }}>
                                    <h3 style={{ margin: '0 0 16px', color: '#2a2a2a' }}>{editProduct ? 'Edit Product' : 'New Product'}</h3>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                        <div>
                                            <label style={{ fontSize: '13px', fontWeight: '500', color: '#555' }}>Product Title</label>
                                            <input style={inputStyle} value={form.product_title}
                                                onChange={e => setForm({ ...form, product_title: e.target.value })} />
                                        </div>
                                        <div>
                                            <label style={{ fontSize: '13px', fontWeight: '500', color: '#555' }}>Price (MAD)</label>
                                            <input style={inputStyle} type="number" value={form.product_price}
                                                onChange={e => setForm({ ...form, product_price: e.target.value })} />
                                        </div>
                                        <div>
                                            <label style={{ fontSize: '13px', fontWeight: '500', color: '#555' }}>Stock Qty</label>
                                            <input style={inputStyle} type="number" value={form.stock_qty}
                                                onChange={e => setForm({ ...form, stock_qty: e.target.value })} />
                                        </div>
                                        <div>
                                            <label style={{ fontSize: '13px', fontWeight: '500', color: '#555' }}>Min Stock Alert</label>
                                            <input style={inputStyle} type="number" value={form.stock_min}
                                                onChange={e => setForm({ ...form, stock_min: e.target.value })} />
                                        </div>
                                        <div>
                                            <label style={{ fontSize: '13px', fontWeight: '500', color: '#555' }}>Catégorie</label>
                                            <select style={{ ...inputStyle, cursor: 'pointer' }} value={form.category_id}
                                                onChange={e => setForm({ ...form, category_id: e.target.value })}>
                                                <option value="1">Casques</option>
                                                <option value="2">Gants</option>
                                                <option value="3">Chaussures</option>
                                                <option value="4">Gilets</option>
                                                <option value="5">Lunettes</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label style={{ fontSize: '13px', fontWeight: '500', color: '#555' }}>
                                                Product Image (jpg, jpeg, png)
                                            </label>
                                            <input type="file" accept=".jpg,.jpeg,.png"
                                                onChange={e => setForm({ ...form, image: e.target.files[0] })}
                                                style={{ ...inputStyle, padding: '6px', cursor: 'pointer' }} />
                                            {form.image && (
                                                <img src={URL.createObjectURL(form.image)} alt="aperçu"
                                                    style={{ marginTop: '8px', width: '80px', height: '80px', objectFit: 'cover', borderRadius: '4px', border: '1px solid #ddd' }} />
                                            )}
                                            {editProduct && editProduct.product_image && !form.image && (
                                                <img src={`http://localhost:8000/storage/${editProduct.product_image}`} alt="actuelle"
                                                    style={{ marginTop: '8px', width: '80px', height: '80px', objectFit: 'cover', borderRadius: '4px', border: '1px solid #ddd' }} />
                                            )}
                                        </div>
                                        <div style={{ gridColumn: '1 / -1' }}>
                                            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', marginTop: '8px' }}>
                                                <input type="checkbox" checked={form.is_featured || false}
                                                    onChange={e => setForm({ ...form, is_featured: e.target.checked })}
                                                    style={{ width: '18px', height: '18px' }} />
                                                <span style={{ fontSize: '14px', fontWeight: '500' }}>Featured on homepage</span>
                                            </label>
                                        </div>
                                        <div style={{ gridColumn: '1 / -1' }}>
                                            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', marginTop: '8px' }}>
                                                <input type="checkbox" checked={form.is_on_sale || false}
                                                    onChange={e => setForm({ ...form, is_on_sale: e.target.checked })}
                                                    style={{ width: '18px', height: '18px' }} />
                                                <span style={{ fontSize: '14px', fontWeight: '500' }}>Mettre en offre de la semaine</span>
                                            </label>
                                        </div>
                                        {form.is_on_sale && (
                                            <div>
                                                <label style={{ fontSize: '13px', fontWeight: '500', color: '#555' }}>Prix en solde (MAD)</label>
                                                <input style={inputStyle} type="number" value={form.sale_price}
                                                    onChange={e => setForm({ ...form, sale_price: e.target.value })} />
                                            </div>
                                        )}
                                    </div>
                                    <button onClick={handleSubmit}
                                        style={{ marginTop: '16px', padding: '10px 28px', background: '#2a2a2a', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: '500' }}>
                                        {editProduct ? 'Save Changes' : 'Add Product'}
                                    </button>
                                </div>
                            )}

                            <div style={{ background: 'white', border: '1px solid #eee', borderRadius: '8px', overflow: 'hidden' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                    <thead>
                                        <tr style={{ background: '#2a2a2a', color: 'white' }}>
                                            {['#', 'Image', 'Product', 'Price', 'Stock', 'Alert', 'Featured', 'Offre', 'Status', 'Actions'].map((h, i) => (
                                                <th key={i} style={{ padding: '12px 16px', textAlign: 'left', fontSize: '13px' }}>{h}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {products.map((p, i) => (
                                            <tr key={p.id} style={{ borderBottom: '1px solid #eee', background: i % 2 === 0 ? 'white' : '#fafafa' }}>
                                                <td style={{ padding: '12px 16px', fontSize: '13px', color: '#888' }}>#{p.id}</td>
                                                <td style={{ padding: '12px 16px' }}>
                                                    {p.product_image ? (
                                                        <img src={`http://localhost:8000/storage/${p.product_image}`} alt={p.product_title}
                                                            style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} />
                                                    ) : (
                                                        <div style={{ width: '50px', height: '50px', background: '#f5f0e8', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>📦</div>
                                                    )}
                                                </td>
                                                <td style={{ padding: '12px 16px', fontSize: '14px', fontWeight: '500' }}>{p.product_title}</td>
                                                <td style={{ padding: '12px 16px', fontSize: '14px', color: '#c9a84c', fontWeight: '600' }}>
                                                    {p.is_on_sale && p.sale_price ? (
                                                        <div>
                                                            <span style={{ textDecoration: 'line-through', color: '#aaa', fontSize: '12px' }}>{p.product_price} MAD</span>
                                                            <br /><span style={{ color: '#e74c3c' }}>{p.sale_price} MAD</span>
                                                        </div>
                                                    ) : `${p.product_price} MAD`}
                                                </td>
                                                <td style={{ padding: '12px 16px', fontSize: '14px' }}>{p.stock_qty}</td>
                                                <td style={{ padding: '12px 16px', fontSize: '14px', color: '#888' }}>{p.stock_min}</td>
                                                <td style={{ padding: '12px 16px', fontSize: '14px' }}>{p.is_featured ? 'Oui' : '-'}</td>
                                                <td style={{ padding: '12px 16px', fontSize: '14px' }}>{p.is_on_sale ? 'Oui' : '-'}</td>
                                                <td style={{ padding: '12px 16px' }}>
                                                    <span style={{ padding: '4px 10px', borderRadius: '20px', fontSize: '12px', background: p.stock_qty <= p.stock_min ? '#fde8e8' : '#e8f5e9', color: p.stock_qty <= p.stock_min ? '#e74c3c' : '#2e7d32' }}>
                                                        {p.stock_qty <= p.stock_min ? 'Low' : 'OK'}
                                                    </span>
                                                </td>
                                                <td style={{ padding: '12px 16px' }}>
                                                    <div style={{ display: 'flex', gap: '8px' }}>
                                                        <button onClick={() => handleEdit(p)}
                                                            style={{ padding: '6px 12px', background: '#c9a84c', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}>Edit</button>
                                                        <button onClick={() => handleDelete(p.id)}
                                                            style={{ padding: '6px 12px', background: '#e74c3c', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}>Delete</button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {activeTab === 'brands' && (
                        <div>
                            <h2 style={{ margin: '0 0 24px', color: '#2a2a2a' }}>Brands</h2>
                            <div style={{ background: 'white', border: '1px solid #eee', borderRadius: '8px', padding: '24px' }}>
                                <p style={{ color: '#888' }}>Gestion des marques — à développer</p>
                            </div>
                        </div>
                    )}

                    {activeTab === 'customers' && (
                        <div>
                            <h2 style={{ margin: '0 0 24px', color: '#2a2a2a' }}>Customers</h2>
                            <div style={{ background: 'white', border: '1px solid #eee', borderRadius: '8px', padding: '24px' }}>
                                <p style={{ color: '#888' }}>Gestion des clients — à développer</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Admin;
