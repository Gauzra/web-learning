import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiUrl } from '../../config/api';
import './Materials.css';

export default function Materials() {
    const navigate = useNavigate();
    const [materials, setMaterials] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [expandedDescriptions, setExpandedDescriptions] = useState({});

    const toggleDescription = (materialId) => {
        setExpandedDescriptions((previous) => ({
            ...previous,
            [materialId]: !previous[materialId]
        }));
    };

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) { navigate('/login', { replace: true }); return; }

        fetch(apiUrl('/api/materials/student'), {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(async (response) => {
                const data = await response.json();
                if (!response.ok) throw new Error(data.message || 'Gagal mengambil materi.');
                setMaterials(Array.isArray(data.data) ? data.data : []);
            })
            .catch((requestError) => setError(requestError.message || 'Gagal mengambil materi.'))
            .finally(() => setLoading(false));
    }, [navigate]);

    return (
        <div className="student-materials-page">
            <header className="student-page-header">
                <p>Ruang Belajar</p>
                <h1>Materi Pembelajaran</h1>
                <span>Pilih materi yang telah diterbitkan oleh dosen.</span>
            </header>
            {error && <div className="student-page-error">{error}</div>}
            {loading ? <div className="student-page-empty">Memuat materi...</div>
                : materials.length === 0 ? <div className="student-page-empty">Belum ada materi yang diterbitkan oleh dosen.</div>
                    : <div className="student-material-grid">{materials.map((material) => (
                        <article key={material.id} className="student-material-card">
                            <div className={`student-material-image${material.theme_image_url ? '' : ' is-placeholder'}`}>
                                {material.theme_image_url ? (
                                    <img src={material.theme_image_url} alt={material.title} loading="lazy" />
                                ) : (
                                    <span>Materi Pembelajaran</span>
                                )}
                            </div>
                            <span>Bab {material.chapter_order}</span>
                            <h2>{material.title}</h2>
                            <div className="student-material-description">
                                <p className={expandedDescriptions[material.id] ? '' : 'is-collapsed'}>
                                    {material.description || 'Belum ada deskripsi materi.'}
                                </p>
                                <button
                                    type="button"
                                    className="student-material-description-toggle"
                                    aria-expanded={Boolean(expandedDescriptions[material.id])}
                                    onClick={() => toggleDescription(material.id)}
                                >
                                    {expandedDescriptions[material.id] ? 'Sembunyikan' : 'Selengkapnya'}
                                </button>
                            </div>
                            <div className="student-material-meta">
                                <span>{material.file_count} dokumen</span>
                                <span>{material.video_count} video</span>
                                <span>{material.exercise_count} latihan</span>
                            </div>
                            <Link to={`/materi/${material.id}`} className="student-material-open">Buka materi</Link>
                        </article>
                    ))}</div>}
        </div>
    );
}
