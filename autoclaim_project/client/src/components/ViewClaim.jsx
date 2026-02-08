import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import "./ViewClaim.css";

function ViewClaim() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [claim, setClaim] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchClaimDetails();
    }, [id]);

    const fetchClaimDetails = async () => {
        try {
            const token = localStorage.getItem("token");
            const response = await fetch(`http://localhost:8000/claims/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (response.status === 401) {
                localStorage.removeItem("token");
                localStorage.removeItem("role");
                navigate("/");
                return;
            }

            if (!response.ok) {
                throw new Error("Failed to fetch claim details");
            }

            const data = await response.json();
            setClaim(data);
        } catch (error) {
            console.error("Error fetching claim:", error);
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    const getStatusBadge = (status) => {
        const statusClasses = {
            pending: "status-pending",
            approved: "status-approved",
            rejected: "status-rejected",
        };
        return <span className={`status-badge ${statusClasses[status]}`}>{status?.toUpperCase()}</span>;
    };

    const formatCurrency = (min, max) => {
        if (!min && !max) return "N/A";
        if (min && max) return `$${min} - $${max}`;
        return `$${min || max}`;
    };

    if (loading) {
        return (
            <>
                <Navbar />
                <div className="view-claim-container">
                    <div className="loading-spinner">Loading claim details...</div>
                </div>
            </>
        );
    }

    if (error || !claim) {
        return (
            <>
                <Navbar />
                <div className="view-claim-container">
                    <div className="error-message">
                        <h2>Error Loading Claim</h2>
                        <p>{error || "Claim not found"}</p>
                        <button onClick={() => navigate("/dashboard")} className="back-btn">
                            Return to Dashboard
                        </button>
                    </div>
                </div>
            </>
        );
    }

    return (
        <>
            <Navbar />
            <div className="view-claim-container">
                <div className="view-claim-header">
                    <button onClick={() => navigate(-1)} className="back-btn">
                        ← Back
                    </button>
                    <h1>Claim Details #{claim.id}</h1>
                </div>

                <div className="claim-grid">
                    {/* Basic Information */}
                    <div className="claim-card">
                        <h2>📋 Basic Information</h2>
                        <div className="info-grid">
                            <div className="info-item">
                                <span className="info-label">Status</span>
                                {getStatusBadge(claim.status)}
                            </div>
                            <div className="info-item">
                                <span className="info-label">Submitted By</span>
                                <span className="info-value">{claim.user_email}</span>
                            </div>
                            <div className="info-item">
                                <span className="info-label">Submission Date</span>
                                <span className="info-value">
                                    {new Date(claim.created_at).toLocaleString()}
                                </span>
                            </div>
                            {claim.vehicle_number_plate && (
                                <div className="info-item">
                                    <span className="info-label">Vehicle Plate</span>
                                    <span className="info-value plate-number">{claim.vehicle_number_plate}</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Claim Description */}
                    {claim.description && (
                        <div className="claim-card full-width">
                            <h2>📝 Claim Description</h2>
                            <p className="description-text">{claim.description}</p>
                        </div>
                    )}

                    {/* AI Analysis */}
                    {claim.ai_recommendation && (
                        <div className="claim-card">
                            <h2>🤖 AI Analysis</h2>
                            <div className="info-grid">
                                <div className="info-item">
                                    <span className="info-label">Recommendation</span>
                                    <span className={`ai-badge ${claim.ai_recommendation}`}>
                                        {claim.ai_recommendation?.toUpperCase()}
                                    </span>
                                </div>
                                <div className="info-item">
                                    <span className="info-label">Estimated Cost</span>
                                    <span className="info-value cost">
                                        {formatCurrency(claim.estimated_cost_min, claim.estimated_cost_max)}
                                    </span>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Forensic Analysis */}
                    {claim.forensic_analysis && (
                        <div className="claim-card">
                            <h2>🔍 Forensic Analysis</h2>
                            <div className="info-grid">
                                {claim.forensic_analysis.ai_damage_type && (
                                    <div className="info-item">
                                        <span className="info-label">Damage Type</span>
                                        <span className="info-value">{claim.forensic_analysis.ai_damage_type}</span>
                                    </div>
                                )}
                                {claim.forensic_analysis.ai_severity && (
                                    <div className="info-item">
                                        <span className="info-label">Severity</span>
                                        <span className={`severity-badge ${claim.forensic_analysis.ai_severity}`}>
                                            {claim.forensic_analysis.ai_severity?.toUpperCase()}
                                        </span>
                                    </div>
                                )}
                                {claim.forensic_analysis.exif_timestamp && (
                                    <div className="info-item">
                                        <span className="info-label">Photo Timestamp</span>
                                        <span className="info-value">
                                            {new Date(claim.forensic_analysis.exif_timestamp).toLocaleString()}
                                        </span>
                                    </div>
                                )}
                                {claim.forensic_analysis.exif_location_name && (
                                    <div className="info-item">
                                        <span className="info-label">Location</span>
                                        <span className="info-value">{claim.forensic_analysis.exif_location_name}</span>
                                    </div>
                                )}
                            </div>

                            {claim.forensic_analysis.ai_affected_parts && claim.forensic_analysis.ai_affected_parts.length > 0 && (
                                <div className="affected-parts">
                                    <span className="info-label">Affected Parts:</span>
                                    <div className="parts-list">
                                        {claim.forensic_analysis.ai_affected_parts.map((part, index) => (
                                            <span key={index} className="part-tag">{part}</span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {claim.forensic_analysis.ai_reasoning && (
                                <div className="reasoning-section">
                                    <span className="info-label">AI Reasoning:</span>
                                    <p className="reasoning-text">{claim.forensic_analysis.ai_reasoning}</p>
                                </div>
                            )}

                            {claim.forensic_analysis.ai_risk_flags && claim.forensic_analysis.ai_risk_flags.length > 0 && (
                                <div className="risk-flags">
                                    <span className="info-label">⚠️ Risk Flags:</span>
                                    <div className="flags-list">
                                        {claim.forensic_analysis.ai_risk_flags.map((flag, index) => (
                                            <span key={index} className="risk-tag">{flag}</span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Uploaded Images */}
                    {(claim.image_paths?.length > 0 || claim.front_image_path || claim.estimate_bill_path) && (
                        <div className="claim-card full-width">
                            <h2>📷 Uploaded Files</h2>

                            {claim.image_paths?.length > 0 && (
                                <div className="image-section">
                                    <h3>Damage Images ({claim.image_paths.length})</h3>
                                    <div className="image-gallery">
                                        {claim.image_paths.map((path, index) => (
                                            <div key={index} className="image-item">
                                                <img
                                                    src={`http://localhost:8000/uploads/${path.split('/').pop()}`}
                                                    alt={`Damage ${index + 1}`}
                                                    onError={(e) => {
                                                        e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23ddd' width='200' height='200'/%3E%3Ctext fill='%23999' x='50%25' y='50%25' text-anchor='middle' dy='.3em'%3EImage Not Found%3C/text%3E%3C/svg%3E";
                                                    }}
                                                />
                                                <span className="image-label">Damage {index + 1}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {claim.front_image_path && (
                                <div className="image-section">
                                    <h3>Front View Image</h3>
                                    <div className="image-gallery">
                                        <div className="image-item">
                                            <img
                                                src={`http://localhost:8000/uploads/${claim.front_image_path.split('/').pop()}`}
                                                alt="Front View"
                                                onError={(e) => {
                                                    e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23ddd' width='200' height='200'/%3E%3Ctext fill='%23999' x='50%25' y='50%25' text-anchor='middle' dy='.3em'%3EImage Not Found%3C/text%3E%3C/svg%3E";
                                                }}
                                            />
                                            <span className="image-label">Front View</span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {claim.estimate_bill_path && (
                                <div className="image-section">
                                    <h3>Estimate Bill</h3>
                                    <div className="file-item">
                                        <span>📄 {claim.estimate_bill_path.split('/').pop()}</span>
                                        <a
                                            href={`http://localhost:8000/uploads/${claim.estimate_bill_path.split('/').pop()}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="view-file-btn"
                                        >
                                            View File
                                        </a>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

export default ViewClaim;
