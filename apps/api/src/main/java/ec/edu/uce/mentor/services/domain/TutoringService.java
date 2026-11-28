package ec.edu.uce.mentor.services.domain;

import ec.edu.uce.mentor.shared.domain.DomainRuleException;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.Objects;
import java.util.UUID;

public class TutoringService {

    private final UUID id;
    private final UUID tutorId;
    private final String subject;
    private final String description;
    private final Modality modality;
    private final int durationMinutes;
    private final BigDecimal hourlyPrice;
    private boolean hidden;

    public TutoringService(
        UUID id,
        UUID tutorId,
        String subject,
        String description,
        Modality modality,
        Integer durationMinutes,
        BigDecimal hourlyPrice,
        HourlyCap hourlyCap
    ) {
        this.id = Objects.requireNonNull(id, "id es obligatorio");
        this.tutorId = Objects.requireNonNull(tutorId, "tutorId es obligatorio");

        if (subject == null || subject.isBlank()) {
            throw new DomainRuleException("RN-05", "La materia es obligatoria.");
        }
        if (description == null || description.isBlank()) {
            throw new DomainRuleException("RN-05", "La descripción es obligatoria.");
        }
        if (modality == null) {
            throw new DomainRuleException("RN-05", "La modalidad (ONLINE / IN_PERSON) es obligatoria.");
        }
        if (durationMinutes == null || durationMinutes <= 0) {
            throw new DomainRuleException("RN-05", "La duración debe ser mayor a 0 minutos.");
        }
        Objects.requireNonNull(hourlyCap, "hourlyCap es obligatorio");

        BigDecimal resolvedPrice = (hourlyPrice == null)
            ? BigDecimal.ZERO.setScale(2, RoundingMode.HALF_UP)
            : hourlyPrice.setScale(2, RoundingMode.HALF_UP);

        if (resolvedPrice.compareTo(BigDecimal.ZERO) < 0) {
            throw new DomainRuleException("RN-07", "El precio por hora no puede ser negativo.");
        }
        if (hourlyCap.isExceededBy(resolvedPrice)) {
            throw new DomainRuleException(
                "RN-07",
                "El precio por hora excede el tope máximo permitido (" + hourlyCap.getMaxHourlyRate() + ")."
            );
        }

        this.subject = subject.trim();
        this.description = description.trim();
        this.modality = modality;
        this.durationMinutes = durationMinutes;
        this.hourlyPrice = resolvedPrice;
        this.hidden = false;
    }

    public void hideByModeration(boolean isAdmin) {
        if (!isAdmin) {
            throw new DomainRuleException(
                "RN-22",
                "Solo un administrador puede ocultar un servicio por moderación."
            );
        }
        this.hidden = true;
    }

    public UUID getId() {
        return id;
    }

    public UUID getTutorId() {
        return tutorId;
    }

    public String getSubject() {
        return subject;
    }

    public String getDescription() {
        return description;
    }

    public Modality getModality() {
        return modality;
    }

    public int getDurationMinutes() {
        return durationMinutes;
    }

    public BigDecimal getHourlyPrice() {
        return hourlyPrice;
    }

    public boolean isHidden() {
        return hidden;
    }
}
