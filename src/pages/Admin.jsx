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
                    borderRadius: 4,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: { beginAtZero: true, ticks: { font: { size: 11 } }, grid: { color: '#E2E8F0' } },
                    x: { ticks: { font: { size: 11 } }, grid: { display: false } }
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
                            i === new Date().getMonth() ? '#F97316' : '#0F172A'
                        ),
                        borderWidth: 0,
                        borderRadius: 4,
                        yAxisID: 'y',
                    },
                    {
                        label: 'CA (MAD)',
                        data: caParMois.map(v => v.ca),
                        type: 'line',
                        borderColor: '#10B981',
                        backgroundColor: 'transparent',
                        borderWidth: 2,
                        pointRadius: 4,
                        pointBackgroundColor: '#fff',
                        yAxisID: 'y1',
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: true, position: 'top', labels: { usePointStyle: true, boxWidth: 6 } }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        position: 'left',
                        ticks: { font: { size: 11 } },
                        title: { display: true, text: 'Quantité' },
                        grid: { color: '#E2E8F0' }
                    },
                    y1: {
                        beginAtZero: true,
                        position: 'right',
                        ticks: { font: { size: 11 } },
                        title: { display: true, text: 'CA (MAD)' },
                        grid: { drawOnChartArea: false }
                    },
                    x: { ticks: { font: { size: 11 }, autoSkip: false }, grid: { display: false } }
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
        const interval = setInterval(fetchData, 30000);
        return () => clearInterval(interval);
    }, []);

    if (!stats) return (
        <div style={{ padding: '48px', textAlign: 'center', color: '#64748B', background: '#FFFFFF', borderRadius: '12px' }}>
            Chargement des indicateurs...
        </div>
    );

    const tauxServiceColor = stats.taux_service >= 95 ? '#10B981'
        : stats.taux_service >= 90 ? '#F97316' : '#EF4444';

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
        background: 'white', 
        border: '1px solid #E2E8F0',
        borderRadius: '12px', 
        padding: '20px',
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.05)'
    };

    const sectionTitle = (text, color = '#64748B') => (
        <p style={{ fontSize: '12px', fontWeight: '700', color, letterSpacing: '1px', margin: '0 0 16px', textTransform: 'uppercase' }}>
            {text}
        </p>
    );

    return (
        <div>
            {/* Header Dashboard */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <div>
                    <h2 style={{ margin: '0 0 8px', color: '#0F172A', fontSize: '24px', fontWeight: '800' }}>Dashboard</h2>
                    <p style={{ margin: 0, fontSize: '14px', color: '#64748B' }}>
                        Vue d'ensemble de la performance et du stock EPI
                    </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <span style={{ fontSize: '12px', color: '#94A3B8', background: '#F1F5F9', padding: '6px 12px', borderRadius: '20px' }}>
                        🕒 {lastUpdate.toLocaleTimeString('fr-FR')}
                    </span>
                    <button
                        onClick={fetchData}
                        style={{ padding: '10px 20px', background: '#F97316', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: '600', boxShadow: '0 4px 6px rgba(249, 115, 22, 0.2)' }}
                    >
                        🔄 Rafraîchir
                    </button>
                </div>
            </div>

            {/* SECTION 1 — KPIs */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', marginBottom: '32px' }}>

                <div style={{ ...cardStyle, borderLeft: `4px solid ${stats.alertes_stock > 0 ? '#EF4444' : '#10B981'}` }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                            <p style={{ fontSize: '12px', color: '#64748B', margin: '0 0 8px', textTransform: 'uppercase', fontWeight: '600' }}>Alerte Stock</p>
                            <p style={{ fontSize: '28px', fontWeight: '800', margin: '0 0 4px', color: '#1E293B' }}>
                                {stats.alertes_stock}
                            </p>
                            <p style={{ fontSize: '12px', margin: 0, color: stats.alertes_stock > 0 ? '#EF4444' : '#10B981', fontWeight: '500' }}>
                                {stats.alertes_stock > 0 ? '⚠️ Réapprov. Urgent' : '✓ Tous OK'}
                            </p>
                        </div>
                        <span style={{ fontSize: '20px', opacity: 0.2 }}>📦</span>
                    </div>
                </div>

                <div style={{ ...cardStyle, borderLeft: `4px solid ${tauxServiceColor}` }}>
                     <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                            <p style={{ fontSize: '12px', color: '#64748B', margin: '0 0 8px', textTransform: 'uppercase', fontWeight: '600' }}>Taux de Service</p>
                            <p style={{ fontSize: '28px', fontWeight: '800', margin: '0 0 4px', color: '#1E293B' }}>
                                {stats.taux_service}%
                            </p>
                            <p style={{ fontSize: '12px', margin: 0, color: '#64748B' }}>
                                Objectif 95%
                            </p>
                        </div>
                        <span style={{ fontSize: '20px', opacity: 0.2 }}>🚀</span>
                    </div>
                </div>

                <div style={{ ...cardStyle, borderLeft: `4px solid ${stats.ruptures > 0 ? '#EF4444' : '#10B981'}` }}>
                     <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                            <p style={{ fontSize: '12px', color: '#64748B', margin: '0 0 8px', textTransform: 'uppercase', fontWeight: '600' }}>Ruptures</p>
                            <p style={{ fontSize: '28px', fontWeight: '800', margin: '0 0 4px', color: '#1E293B' }}>
                                {stats.ruptures}
                            </p>
                            <p style={{ fontSize: '12px', margin: 0, color: '#64748B' }}>Stock = 0</p>
                        </div>
                        <span style={{ fontSize: '20px', opacity: 0.2 }}>🚫</span>
                    </div>
                </div>

                <div style={{ ...cardStyle, borderLeft: '4px solid #3B82F6' }}>
                     <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                            <p style={{ fontSize: '12px', color: '#64748B', margin: '0 0 8px', textTransform: 'uppercase', fontWeight: '600' }}>Livraison</p>
                            <p style={{ fontSize: '28px', fontWeight: '800', margin: '0 0 4px', color: '#1E293B' }}>
                                {disponibilite}%
                            </p>
                            <p style={{ fontSize: '12px', margin: 0, color: '#64748B' }}>
                                {stats.commandes_livrees} / {stats.total_commandes} cmd
                            </p>
                        </div>
                        <span style={{ fontSize: '20px', opacity: 0.2 }}>🚚</span>
                    </div>
                </div>
            </div>

            {/* SECTION 2 — INDICATEURS */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', marginBottom: '32px' }}>
                {[
                    { label: 'Taux rotation', value: stats.taux_rotation + 'x', desc: 'Ventes / Stock moy', color: '#0F172A' },
                    { label: 'Couverture stock', value: stats.couverture_stock + ' jrs', desc: 'Stock / besoin jour', color: '#3B82F6' },
                    { label: 'Durée stockage', value: stats.duree_moyenne + ' jrs', desc: '360 / Rotation', color: '#F97316' },
                    { label: 'Valeur stock', value: Number(stats.valeur_stock).toLocaleString() + ' MAD', desc: 'Immobilisation', color: '#10B981' },
                ].map((s, i) => (
                    <div key={i} style={cardStyle}>
                        <p style={{ fontSize: '12px', color: '#64748B', margin: '0 0 8px', textTransform: 'uppercase', fontWeight: '600' }}>{s.label}</p>
                        <p style={{ fontSize: '20px', fontWeight: '700', margin: '0 0 4px', color: s.color }}>{s.value}</p>
                        <p style={{ fontSize: '12px', margin: 0, color: '#94A3B8' }}>{s.desc}</p>
                    </div>
                ))}
            </div>

            {/* SECTION 3 — BARRES DE PROGRESSION */}
            {sectionTitle('Objectifs vs Réalisé')}
            <div style={{ ...cardStyle, marginBottom: '32px' }}>
                {[
                    { label: 'Taux de service', value: stats.taux_service, objectif: 95, unite: '%', color: tauxServiceColor },
                    { label: 'Disponibilité livraison', value: disponibilite, objectif: 90, unite: '%', color: '#3B82F6' },
                    { label: 'Taux de rotation', value: Math.min(stats.taux_rotation * 25, 100), objectif: 100, unite: '', color: '#0F172A', display: stats.taux_rotation + 'x / obj. 4x' },
                ].map((item, i) => (
                    <div key={i} style={{ marginBottom: i < 2 ? '20px' : 0 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                            <span style={{ fontSize: '14px', color: '#1E293B', fontWeight: '600' }}>{item.label}</span>
                            <span style={{ fontSize: '14px', color: '#64748B', fontWeight: '500' }}>
                                {item.display || `${item.value}${item.unite} / Obj. ${item.objectif}${item.unite}`}
                            </span>
                        </div>
                        <div style={{ background: '#F1F5F9', borderRadius: '6px', height: '10px', position: 'relative', overflow: 'hidden' }}>
                            <div style={{ width: `${Math.min(item.value, 100)}%`, height: '100%', background: item.color, borderRadius: '6px', transition: 'width 0.8s ease' }} />
                        </div>
                    </div>
                ))}
            </div>

            {/* SECTION 4 — GRAPHIQUES */}
            {sectionTitle('Analyse Ventes & Catégories')}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '32px' }}>
                <div style={{ ...cardStyle, marginBottom: '0' }}>
                    <p style={{ fontSize: '14px', fontWeight: '600', color: '#1E293B', margin: '0 0 16px' }}>
                        Couverture par catégorie (jours)
                    </p>
                    <DashboardBarChart
                        id="coverageChart"
                        labels={couvertureParCat.map(c => c.name)}
                        data={couvertureParCat.map(c => c.jours)}
                        color="#F97316"
                        label="Jours de couverture"
                    />
                </div>
                <div style={{ ...cardStyle, marginBottom: '0' }}>
                    <p style={{ fontSize: '14px', fontWeight: '600', color: '#1E293B', margin: '0 0 16px' }}>
                        Commandes par statut
                    </p>
                    <DashboardBarChart
                        id="ordersChart"
                        labels={['En attente', 'Livrées', 'Total']}
                        data={[stats.commandes_attente, stats.commandes_livrees, stats.total_commandes]}
                        color="#3B82F6"
                        label="Commandes"
                    />
                </div>
            </div>

            {/* SECTION 5 — GRAPHIQUE VENTES */}
            {sectionTitle('Historique des Ventes')}
            <div style={{ ...cardStyle, marginBottom: '32px' }}>
                 <VentesChart ventesParMois={stats.ventes_par_mois} caParMois={stats.ca_par_mois} />
            </div>

            {/* SECTION 6 — TOP/FLOP */}
            {sectionTitle('Analyse des Stocks')}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '32px' }}>
                <div style={{ ...cardStyle, marginBottom: '0' }}>
                    <p style={{ fontSize: '14px', fontWeight: '600', color: '#10B981', margin: '0 0 16px' }}>
                        Top 5 — Rotation rapide
                    </p>
                    {topRotation.map((p, i) => (
                        <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: i < 4 ? '1px solid #F1F5F9' : 'none' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <span style={{ fontSize: '12px', fontWeight: '800', color: '#10B981', width: '20px', height: '20px', background: '#ECFDF5', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i + 1}</span>
                                <span style={{ fontSize: '14px', color: '#334155', fontWeight: '500' }}>{p.product_title}</span>
                            </div>
                            <span style={{ fontSize: '13px', fontWeight: '700', color: '#10B981', background: '#ECFDF5', padding: '4px 10px', borderRadius: '20px' }}>
                                {p.rotation}x
                            </span>
                        </div>
                    ))}
                </div>
                <div style={{ ...cardStyle, marginBottom: '0' }}>
                    <p style={{ fontSize: '14px', fontWeight: '600', color: '#EF4444', margin: '0 0 16px' }}>
                        Flop 5 — Stocks dormants
                    </p>
                    {flopRotation.map((p, i) => (
                        <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: i < 4 ? '1px solid #F1F5F9' : 'none' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <span style={{ fontSize: '12px', fontWeight: '800', color: '#EF4444', width: '20px', height: '20px', background: '#FEF2F2', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i + 1}</span>
                                <span style={{ fontSize: '14px', color: '#334155', fontWeight: '500' }}>{p.product_title}</span>
                            </div>
                            <span style={{ fontSize: '13px', fontWeight: '700', color: '#EF4444', background: '#FEF2F2', padding: '4px 10px', borderRadius: '20px' }}>
                                {p.rotation}x
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* SECTION 7 — TABLEAU RÉAPPRO */}
            {aReapprovisionner.length > 0 && (
                <>
                    {sectionTitle('Réapprovisionnement Urgent', '#EF4444')}
                    <div style={{ ...cardStyle, marginBottom: '32px' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ borderBottom: '2px solid #E2E8F0', textAlign: 'left' }}>
                                    {['Produit', 'Stock Actuel', 'Seuil', 'À commander', 'Statut'].map((h, i) => (
                                        <th key={i} style={{ padding: '12px 16px', fontSize: '12px', color: '#64748B', fontWeight: '600', textTransform: 'uppercase' }}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {aReapprovisionner.map((p, i) => (
                                    <tr key={p.id} style={{ borderBottom: '1px solid #F1F5F9', background: 'white' }}>
                                        <td style={{ padding: '12px 16px', fontSize: '14px', fontWeight: '600', color: '#334155' }}>{p.product_title}</td>
                                        <td style={{ padding: '12px 16px', fontSize: '14px', color: '#EF4444', fontWeight: '700' }}>{p.stock_qty}</td>
                                        <td style={{ padding: '12px 16px', fontSize: '14px', color: '#64748B' }}>{p.stock_min}</td>
                                        <td style={{ padding: '12px 16px', fontSize: '14px', fontWeight: '700', color: '#3B82F6' }}>{p.qteACommander} unités</td>
                                        <td style={{ padding: '12px 16px' }}>
                                            <span style={{ fontSize: '12px', fontWeight: '700', color: '#991B1B', background: '#FEF2F2', padding: '4px 10px', borderRadius: '20px' }}>
                                                {p.stock_qty === 0 ? 'RUPTURE' : 'CRITIQUE'}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </>
            )}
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
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h2 style={{ margin: 0, color: '#0F172A', fontSize: '24px', fontWeight: '800' }}>Catégories</h2>
            </div>
            
            <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '24px', marginBottom: '24px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                <h3 style={{ margin: '0 0 16px', color: '#1E293B', fontSize: '18px' }}>Ajouter une catégorie</h3>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <input type="text" placeholder="Nom de la catégorie..." value={newCat}
                        onChange={e => setNewCat(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && handleAdd()}
                        style={{ flex: 1, padding: '12px', border: '1px solid #CBD5E1', borderRadius: '8px', fontSize: '14px', outline: 'none' }} />
                    <button onClick={handleAdd}
                        style={{ padding: '12px 24px', background: '#0F172A', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', boxShadow: '0 4px 6px rgba(15, 23, 42, 0.1)' }}>
                        + Ajouter
                    </button>
                </div>
            </div>

            <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ background: '#F8FAFC', color: '#64748B' }}>
                            <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', textTransform: 'uppercase', fontWeight: '700', letterSpacing: '0.5px' }}>#</th>
                            <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', textTransform: 'uppercase', fontWeight: '700', letterSpacing: '0.5px' }}>Nom</th>
                            <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', textTransform: 'uppercase', fontWeight: '700', letterSpacing: '0.5px' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {categories.map((cat, i) => (
                            <tr key={cat.id} style={{ borderBottom: '1px solid #F1F5F9', background: 'white', transition: 'background 0.2s' }}
                                onMouseEnter={e => e.currentTarget.style.background = '#F8FAFC'}
                                onMouseLeave={e => e.currentTarget.style.background = 'white'}
                            >
                                <td style={{ padding: '16px 24px', fontSize: '14px', color: '#94A3B8' }}>#{cat.id}</td>
                                <td style={{ padding: '16px 24px', fontSize: '14px', fontWeight: '600', color: '#334155' }}>{cat.cat_title}</td>
                                <td style={{ padding: '16px 24px' }}>
                                    <button onClick={() => handleDelete(cat.id)}
                                        style={{ padding: '8px 16px', background: '#FEF2F2', color: '#EF4444', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: '600' }}>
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
        if (status === 'pending')   return { bg: '#FFFBEB', color: '#B45309', border: '#FCD34D' };
        if (status === 'confirmed') return { bg: '#EFF6FF', color: '#1D4ED8', border: '#93C5FD' };
        if (status === 'delivered') return { bg: '#ECFDF5', color: '#047857', border: '#6EE7B7' };
        if (status === 'cancelled') return { bg: '#FEF2F2', color: '#B91C1C', border: '#FCA5A5' };
        return { bg: '#F1F5F9', color: '#64748B', border: '#CBD5E1' };
    };

    return (
        <div>
             <h2 style={{ margin: '0 0 24px', color: '#0F172A', fontSize: '24px', fontWeight: '800' }}>Commandes</h2>
            {orders.length === 0 ? (
                <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '48px', textAlign: 'center', color: '#64748B' }}>
                    Aucune commande pour le moment.
                </div>
            ) : (
                <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ background: '#F8FAFC', color: '#64748B' }}>
                                {['#', 'Client', 'Produits', 'Total', 'Date', 'Statut', 'Action'].map((h, i) => (
                                    <th key={i} style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', textTransform: 'uppercase', fontWeight: '700', letterSpacing: '0.5px' }}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map((order, i) => (
                                <tr key={order.id} style={{ borderBottom: '1px solid #F1F5F9', background: 'white' }}
                                onMouseEnter={e => e.currentTarget.style.background = '#F8FAFC'}
                                onMouseLeave={e => e.currentTarget.style.background = 'white'}
                                >
                                    <td style={{ padding: '16px 24px', fontSize: '14px', color: '#94A3B8' }}>#{order.id}</td>
                                    <td style={{ padding: '16px 24px', fontSize: '14px' }}>
                                        <div style={{ fontWeight: '600', color: '#334155' }}>{order.user?.name}</div>
                                        <div style={{ fontSize: '13px', color: '#64748B' }}>{order.user?.email}</div>
                                    </td>
                                    <td style={{ padding: '16px 24px', fontSize: '13px', color: '#475569' }}>
                                        {order.items?.map(item => (
                                            <div key={item.id} style={{ marginBottom: '4px' }}>
                                                {item.product?.product_title} x {item.quantity}
                                            </div>
                                        ))}
                                    </td>
                                    <td style={{ padding: '16px 24px', fontSize: '15px', fontWeight: '700', color: '#0F172A' }}>
                                        {order.total} MAD
                                    </td>
                                    <td style={{ padding: '16px 24px', fontSize: '14px', color: '#64748B' }}>
                                        {new Date(order.created_at).toLocaleDateString('fr-FR')}
                                    </td>
                                    <td style={{ padding: '16px 24px' }}>
                                        <span style={{ padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '600', background: statusColor(order.status).bg, color: statusColor(order.status).color, border: `1px solid ${statusColor(order.status).border}` }}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td style={{ padding: '16px 24px' }}>
                                        <select value={order.status} onChange={e => handleStatus(order.id, e.target.value)}
                                            style={{ padding: '8px', border: '1px solid #CBD5E1', borderRadius: '6px', fontSize: '13px', cursor: 'pointer', outline: 'none', background: '#fff' }}>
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

// ===== SUPPLIERS TAB =====
function SuppliersTab({ suppliers, onAdd, onDelete, showForm, toggleForm }) {
    const [localForm, setLocalForm] = useState({
        company_name: '', contact_name: '', email: '', phone: '', address: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        onAdd(localForm);
        setLocalForm({ company_name: '', contact_name: '', email: '', phone: '', address: '' });
    };

    const inputStyle = {
        width: '100%', padding: '10px', border: '1px solid #CBD5E1',
        borderRadius: '6px', fontSize: '14px', boxSizing: 'border-box', marginTop: '6px', outline: 'none'
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h2 style={{ margin: 0, color: '#0F172A', fontSize: '24px', fontWeight: '800' }}>Fournisseurs</h2>
                <button onClick={toggleForm}
                    style={{ padding: '12px 24px', background: '#0F172A', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', boxShadow: '0 4px 6px rgba(15, 23, 42, 0.2)' }}>
                    {showForm ? 'Annuler' : '+ Nouveau Fournisseur'}
                </button>
            </div>

            {showForm && (
                <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '24px', marginBottom: '24px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
                    <h3 style={{ margin: '0 0 20px', color: '#0F172A', fontSize: '18px', fontWeight: '700' }}>Ajouter un Fournisseur</h3>
                    <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                        <div>
                            <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>Nom Entreprise</label>
                            <input style={inputStyle} required value={localForm.company_name} onChange={e => setLocalForm({...localForm, company_name: e.target.value})} />
                        </div>
                        <div>
                            <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>Nom Contact</label>
                            <input style={inputStyle} required value={localForm.contact_name} onChange={e => setLocalForm({...localForm, contact_name: e.target.value})} />
                        </div>
                        <div>
                            <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>Email</label>
                            <input style={inputStyle} type="email" required value={localForm.email} onChange={e => setLocalForm({...localForm, email: e.target.value})} />
                        </div>
                        <div>
                            <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>Téléphone</label>
                            <input style={inputStyle} required value={localForm.phone} onChange={e => setLocalForm({...localForm, phone: e.target.value})} />
                        </div>
                        <div style={{ gridColumn: '1 / -1' }}>
                            <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>Adresse</label>
                            <input style={inputStyle} value={localForm.address} onChange={e => setLocalForm({...localForm, address: e.target.value})} />
                        </div>
                        <div style={{ gridColumn: '1 / -1' }}>
                            <button type="submit" style={{ marginTop: '20px', padding: '12px 28px', background: '#0F172A', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' }}>
                                Enregistrer Fournisseur
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ background: '#F8FAFC', color: '#64748B' }}>
                            <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', textTransform: 'uppercase', fontWeight: '700' }}>Entreprise</th>
                            <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', textTransform: 'uppercase', fontWeight: '700' }}>Contact</th>
                            <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', textTransform: 'uppercase', fontWeight: '700' }}>Email/Tel</th>
                            <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', textTransform: 'uppercase', fontWeight: '700' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {suppliers.map((s, i) => (
                            <tr key={s.id} style={{ borderBottom: '1px solid #F1F5F9', background: 'white' }}>
                                <td style={{ padding: '16px 24px', fontSize: '14px', fontWeight: '700', color: '#334155' }}>{s.company_name}</td>
                                <td style={{ padding: '16px 24px', fontSize: '14px', color: '#64748B' }}>{s.contact_name}</td>
                                <td style={{ padding: '16px 24px', fontSize: '13px', color: '#64748B' }}>
                                    <div>{s.email}</div>
                                    <div>{s.phone}</div>
                                </td>
                                <td style={{ padding: '16px 24px' }}>
                                    <button onClick={() => onDelete(s.id)}
                                        style={{ padding: '8px 16px', background: '#FEF2F2', color: '#EF4444', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: '600' }}>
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

    // --- ETATS POUR FOURNISSEURS ---
    const [suppliers, setSuppliers] = useState([]);
    const [showSupplierForm, setShowSupplierForm] = useState(false);

    const user = JSON.parse(localStorage.getItem('user') || '{}');

    useEffect(() => { fetchProducts(); fetchSuppliers(); }, []);

    const fetchProducts = async () => {
        const res = await api.get('/products');
        setProducts(res.data);
    };

    const fetchSuppliers = async () => {
        try {
            const res = await api.get('/suppliers');
            setSuppliers(res.data);
        } catch (err) {
            console.error("Erreur chargement fournisseurs", err);
        }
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

    // --- LOGIQUE FOURNISSEURS ---
    const handleAddSupplier = async (data) => {
        try {
            await api.post('/suppliers', data);
            alert('Fournisseur ajouté !');
            setShowSupplierForm(false);
            fetchSuppliers();
        } catch (err) {
            alert('Erreur : ' + JSON.stringify(err.response?.data));
        }
    };

    const handleDeleteSupplier = async (id) => {
        if (!window.confirm('Supprimer ce fournisseur ?')) return;
        await api.delete(`/suppliers/${id}`);
        fetchSuppliers();
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('isAdmin');
        localStorage.removeItem('user');
        navigate('/admin/login');
    };

    const inputStyle = {
        width: '100%', padding: '10px', border: '1px solid #CBD5E1',
        borderRadius: '6px', fontSize: '14px', boxSizing: 'border-box', marginTop: '6px', outline: 'none'
    };

    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: '🏠' },
        { id: 'products', label: 'Produits', icon: '📦' },
        { id: 'categories', label: 'Catégories', icon: '📂' },
        { id: 'suppliers', label: 'Fournisseurs', icon: '🏭' }, // AJOUTÉ
        { id: 'brands', label: 'Marques', icon: '🏷️' },
        { id: 'orders', label: 'Commandes', icon: '📋' },
        { id: 'customers', label: 'Clients', icon: '👥' },
    ];

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: '#F8FAFC' }}>

            {/* SIDEBAR */}
            <div style={{ width: '260px', background: '#0F172A', color: '#94A3B8', display: 'flex', flexDirection: 'column', flexShrink: 0, boxShadow: '4px 0 10px rgba(0,0,0,0.05)' }}>
                <div style={{ padding: '32px 24px', borderBottom: '1px solid #1E293B', textAlign: 'center' }}>
                    <div style={{ fontSize: '36px', marginBottom: '8px' }}>🛡️</div>
                    <div style={{ fontSize: '20px', fontWeight: '800', color: '#FFFFFF', letterSpacing: '1px' }}>SECURIX</div>
                    <div style={{ fontSize: '12px', color: '#F97316', marginTop: '4px', fontWeight: '600', textTransform: 'uppercase' }}>Admin Panel</div>
                </div>
                <nav style={{ flex: 1, padding: '24px 16px' }}>
                    {menuItems.map(item => (
                        <div key={item.id} onClick={() => setActiveTab(item.id)}
                            style={{
                                padding: '12px 16px', cursor: 'pointer',
                                display: 'flex', alignItems: 'center', gap: '12px', fontSize: '14px', fontWeight: '500',
                                background: activeTab === item.id ? '#1E293B' : 'transparent',
                                borderRadius: '8px',
                                color: activeTab === item.id ? '#FFFFFF' : '#94A3B8',
                                transition: 'all 0.2s',
                                marginBottom: '4px'
                            }}
                            onMouseEnter={(e) => activeTab !== item.id && (e.currentTarget.style.background = '#1E293B', e.currentTarget.style.color = '#CBD5E1')}
                            onMouseLeave={(e) => activeTab !== item.id && (e.currentTarget.style.background = 'transparent', e.currentTarget.style.color = '#94A3B8')}
                        >
                            <span>{item.icon}</span>
                            <span>{item.label}</span>
                        </div>
                    ))}
                </nav>
                <div style={{ padding: '16px', borderTop: '1px solid #1E293B' }}>
                    <div onClick={() => navigate('/')}
                        style={{ padding: '12px', cursor: 'pointer', color: '#94A3B8', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '10px', borderRadius: '8px', transition: 'all 0.2s' }}
                         onMouseEnter={e => {e.currentTarget.style.background = '#1E293B'; e.currentTarget.style.color = 'white';}}
                         onMouseLeave={e => {e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#94A3B8';}}
                    >
                        🌐 Retour au site
                    </div>
                </div>
            </div>

            {/* Contenu */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                <div style={{ background: 'white', padding: '16px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #E2E8F0', height: '70px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '15px', color: '#334155', fontWeight: '600' }}>
                        👤 {user.name || 'Admin'}
                    </div>
                    <button onClick={handleLogout}
                        style={{ padding: '8px 16px', background: '#FEF2F2', color: '#EF4444', border: '1px solid #FECACA', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: '600', transition: 'all 0.2s' }}
                        onMouseEnter={e => { e.currentTarget.style.background = '#EF4444'; e.currentTarget.style.color = 'white'; }}
                        onMouseLeave={e => { e.currentTarget.style.background = '#FEF2F2'; e.currentTarget.style.color = '#EF4444'; }}
                    >
                        Déconnexion
                    </button>
                </div>

                <div style={{ padding: '32px', flex: 1, overflowY: 'auto' }}>

                    {activeTab === 'dashboard' && <DashboardTab />}
                    {activeTab === 'categories' && <CategoriesTab />}
                    {activeTab === 'orders' && <OrdersTab />}
                    
                    {/* NOUVELLE TAB FOURNISSEURS */}
                    {activeTab === 'suppliers' && (
                        <SuppliersTab 
                            suppliers={suppliers} 
                            onAdd={handleAddSupplier} 
                            onDelete={handleDeleteSupplier}
                            showForm={showSupplierForm}
                            toggleForm={() => setShowSupplierForm(!showSupplierForm)}
                        />
                    )}

                    {activeTab === 'products' && (
                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                                <h2 style={{ margin: 0, color: '#0F172A', fontSize: '24px', fontWeight: '800' }}>Produits</h2>
                                <button onClick={() => { setShowForm(!showForm); setEditProduct(null); setForm({ product_title: '', product_price: '', stock_qty: '', stock_min: '', category_id: 1, brand_id: 1, is_featured: false, is_on_sale: false, sale_price: '', image: null }); }}
                                    style={{ padding: '12px 24px', background: '#F97316', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', boxShadow: '0 4px 6px rgba(249, 115, 22, 0.2)' }}>
                                    {showForm ? 'Annuler' : '+ Nouveau Produit'}
                                </button>
                            </div>

                            {showForm && (
                                <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '24px', marginBottom: '24px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
                                    <h3 style={{ margin: '0 0 20px', color: '#0F172A', fontSize: '18px', fontWeight: '700' }}>{editProduct ? 'Modifier Produit' : 'Nouveau Produit'}</h3>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                                        <div>
                                            <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>Titre du produit</label>
                                            <input style={inputStyle} value={form.product_title}
                                                onChange={e => setForm({ ...form, product_title: e.target.value })} />
                                        </div>
                                        <div>
                                            <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>Prix (MAD)</label>
                                            <input style={inputStyle} type="number" value={form.product_price}
                                                onChange={e => setForm({ ...form, product_price: e.target.value })} />
                                        </div>
                                        <div>
                                            <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>Quantité en Stock</label>
                                            <input style={inputStyle} type="number" value={form.stock_qty}
                                                onChange={e => setForm({ ...form, stock_qty: e.target.value })} />
                                        </div>
                                        <div>
                                            <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>Seuil d'alerte</label>
                                            <input style={inputStyle} type="number" value={form.stock_min}
                                                onChange={e => setForm({ ...form, stock_min: e.target.value })} />
                                        </div>
                                        <div>
                                            <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>Catégorie</label>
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
                                            <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>
                                                Image produit (jpg, jpeg, png)
                                            </label>
                                            <input type="file" accept=".jpg,.jpeg,.png"
                                                onChange={e => setForm({ ...form, image: e.target.files[0] })}
                                                style={{ ...inputStyle, padding: '6px', cursor: 'pointer' }} />
                                            {form.image && (
                                                <img src={URL.createObjectURL(form.image)} alt="aperçu"
                                                    style={{ marginTop: '8px', width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px', border: '1px solid #E2E8F0' }} />
                                            )}
                                            {editProduct && editProduct.product_image && !form.image && (
                                                <img src={`http://localhost:8000/storage/${editProduct.product_image}`} alt="actuelle"
                                                    style={{ marginTop: '8px', width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px', border: '1px solid #E2E8F0' }} />
                                            )}
                                        </div>
                                        <div style={{ gridColumn: '1 / -1' }}>
                                            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', marginTop: '8px' }}>
                                                <input type="checkbox" checked={form.is_featured || false}
                                                    onChange={e => setForm({ ...form, is_featured: e.target.checked })}
                                                    style={{ width: '18px', height: '18px', accentColor: '#F97316' }} />
                                                <span style={{ fontSize: '14px', fontWeight: '500', color: '#334155' }}>Mettre en vedette (Accueil)</span>
                                            </label>
                                        </div>
                                        <div style={{ gridColumn: '1 / -1' }}>
                                            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', marginTop: '8px' }}>
                                                <input type="checkbox" checked={form.is_on_sale || false}
                                                    onChange={e => setForm({ ...form, is_on_sale: e.target.checked })}
                                                    style={{ width: '18px', height: '18px', accentColor: '#F97316' }} />
                                                <span style={{ fontSize: '14px', fontWeight: '500', color: '#334155' }}>Mettre en promotion (Offre)</span>
                                            </label>
                                        </div>
                                        {form.is_on_sale && (
                                            <div>
                                                <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>Prix en solde (MAD)</label>
                                                <input style={inputStyle} type="number" value={form.sale_price}
                                                    onChange={e => setForm({ ...form, sale_price: e.target.value })} />
                                            </div>
                                        )}
                                    </div>
                                    <button onClick={handleSubmit}
                                        style={{ marginTop: '24px', padding: '12px 28px', background: '#0F172A', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', boxShadow: '0 4px 6px rgba(15, 23, 42, 0.2)' }}>
                                        {editProduct ? 'Sauvegarder' : 'Ajouter Produit'}
                                    </button>
                                </div>
                            )}

                            <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                    <thead>
                                        <tr style={{ background: '#F8FAFC', color: '#64748B' }}>
                                            {['#', 'Image', 'Produit', 'Prix', 'Stock', 'Alert', 'Vedette', 'Offre', 'Statut', 'Actions'].map((h, i) => (
                                                <th key={i} style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', textTransform: 'uppercase', fontWeight: '700', letterSpacing: '0.5px' }}>{h}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {products.map((p, i) => (
                                            <tr key={p.id} style={{ borderBottom: '1px solid #F1F5F9', background: 'white' }}
                                             onMouseEnter={e => e.currentTarget.style.background = '#F8FAFC'}
                                             onMouseLeave={e => e.currentTarget.style.background = 'white'}
                                            >
                                                <td style={{ padding: '16px 24px', fontSize: '14px', color: '#94A3B8' }}>#{p.id}</td>
                                                <td style={{ padding: '16px 24px' }}>
                                                    {p.product_image ? (
                                                        <img src={`http://localhost:8000/storage/${p.product_image}`} alt={p.product_title}
                                                            style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '6px', border: '1px solid #E2E8F0' }} />
                                                    ) : (
                                                        <div style={{ width: '50px', height: '50px', background: '#F1F5F9', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>📦</div>
                                                    )}
                                                </td>
                                                <td style={{ padding: '16px 24px', fontSize: '14px', fontWeight: '600', color: '#334155' }}>{p.product_title}</td>
                                                <td style={{ padding: '16px 24px', fontSize: '14px', color: '#0F172A', fontWeight: '700' }}>
                                                    {p.is_on_sale && p.sale_price ? (
                                                        <div>
                                                            <span style={{ textDecoration: 'line-through', color: '#94A3B8', fontSize: '12px' }}>{p.product_price} MAD</span>
                                                            <br /><span style={{ color: '#EF4444' }}>{p.sale_price} MAD</span>
                                                        </div>
                                                    ) : `${p.product_price} MAD`}
                                                </td>
                                                <td style={{ padding: '16px 24px', fontSize: '14px', color: '#64748B' }}>{p.stock_qty}</td>
                                                <td style={{ padding: '16px 24px', fontSize: '14px', color: '#94A3B8' }}>{p.stock_min}</td>
                                                <td style={{ padding: '16px 24px', fontSize: '14px' }}>{p.is_featured ? '✅' : '-'}</td>
                                                <td style={{ padding: '16px 24px', fontSize: '14px' }}>{p.is_on_sale ? '✅' : '-'}</td>
                                                <td style={{ padding: '16px 24px' }}>
                                                    <span style={{ padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '700', background: p.stock_qty <= p.stock_min ? '#FEF2F2' : '#ECFDF5', color: p.stock_qty <= p.stock_min ? '#EF4444' : '#10B981', border: p.stock_qty <= p.stock_min ? '1px solid #FECACA' : '1px solid #6EE7B7' }}>
                                                        {p.stock_qty <= p.stock_min ? 'LOW' : 'OK'}
                                                    </span>
                                                </td>
                                                <td style={{ padding: '16px 24px' }}>
                                                    <div style={{ display: 'flex', gap: '8px' }}>
                                                        <button onClick={() => handleEdit(p)}
                                                            style={{ padding: '6px 12px', background: '#F1F5F9', color: '#0F172A', border: '1px solid #CBD5E1', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontWeight: '600' }}>Edit</button>
                                                        <button onClick={() => handleDelete(p.id)}
                                                            style={{ padding: '6px 12px', background: '#FEF2F2', color: '#EF4444', border: '1px solid #FECACA', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontWeight: '600' }}>Delete</button>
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
                            <h2 style={{ margin: '0 0 24px', color: '#0F172A', fontSize: '24px', fontWeight: '800' }}>Marques</h2>
                            <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '24px', textAlign: 'center', color: '#64748B' }}>
                                🚧 Gestion des marques — Fonctionnalité à venir
                            </div>
                        </div>
                    )}

                    {activeTab === 'customers' && (
                        <div>
                            <h2 style={{ margin: '0 0 24px', color: '#0F172A', fontSize: '24px', fontWeight: '800' }}>Clients</h2>
                            <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '24px', textAlign: 'center', color: '#64748B' }}>
                                🚧 Gestion des clients — Fonctionnalité à venir
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Admin;