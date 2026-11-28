package ec.edu.uce.mentor.admin.domain;

import ec.edu.uce.mentor.shared.domain.DomainRuleException;

import java.time.LocalDateTime;
import java.util.Objects;
import java.util.UUID;

public class Report {

    private final UUID id;
    private final UUID targetId;
    private final String reason;
    private ReportStatus status;
    private String decisionNote;
    private UUID decidedByAdminId;
    private LocalDateTime decidedAt;

    public Report(UUID id, UUID targetId, String reason) {
        this.id = Objects.requireNonNull(id, "El id del reporte es obligatorio.");
        this.targetId = Objects.requireNonNull(targetId, "El id del recurso reportado es obligatorio.");
        if (reason == null || reason.isBlank()) {
            throw new DomainRuleException("RN-23", "El motivo del reporte es obligatorio.");
        }
        this.reason = reason.trim();
        this.status = ReportStatus.OPEN;
    }

    public Report(UUID id, UUID reporterId, UUID targetId, String reason) {
        this(id, targetId, reason);
        Objects.requireNonNull(reporterId, "El id del reportante es obligatorio.");
    }

    public void resolve(UUID adminId, boolean isAdmin, String decisionNote, LocalDateTime decidedAt) {
        resolve(adminId, decisionNote, ReportStatus.RESOLVED, decidedAt, isAdmin);
    }

    public void resolve(UUID adminId, String decisionNote, ReportStatus finalStatus, LocalDateTime decidedAt, boolean isAdmin) {
        if (!isAdmin) {
            throw new DomainRuleException("RN-23", "Solo un Administrador puede resolver reportes.");
        }
        Objects.requireNonNull(adminId, "El id del administrador es obligatorio.");
        Objects.requireNonNull(decidedAt, "La fecha de decisión es obligatoria.");
        if (decisionNote == null || decisionNote.isBlank()) {
            throw new DomainRuleException("RN-23", "Debe registrarse una nota de decisión administrativa.");
        }
        if (finalStatus != ReportStatus.RESOLVED && finalStatus != ReportStatus.DISMISSED) {
            throw new DomainRuleException("RN-23", "El estado final debe ser RESOLVED o DISMISSED.");
        }
        this.status = finalStatus;
        this.decisionNote = decisionNote.trim();
        this.decidedByAdminId = adminId;
        this.decidedAt = decidedAt;
    }

    public UUID getId() {
        return id;
    }

    public UUID getTargetId() {
        return targetId;
    }

    public String getReason() {
        return reason;
    }

    public ReportStatus getStatus() {
        return status;
    }

    public String getDecisionNote() {
        return decisionNote;
    }

    public String getDecisionRecord() {
        return decisionNote;
    }

    public UUID getDecidedByAdminId() {
        return decidedByAdminId;
    }

    public LocalDateTime getDecidedAt() {
        return decidedAt;
    }
}
