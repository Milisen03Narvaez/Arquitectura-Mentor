package ec.edu.uce.mentor.services.domain;

import ec.edu.uce.mentor.shared.domain.DomainRuleException;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Objects;
import java.util.UUID;

public class TimeSlot {

    private final UUID id;
    private final UUID tutorId;
    private final LocalDateTime startTime;
    private final LocalDateTime endTime;
    private TimeSlotStatus status;

    public TimeSlot(UUID id, UUID tutorId, LocalDateTime startTime, LocalDateTime endTime) {
        this.id = Objects.requireNonNull(id, "id es obligatorio");
        this.tutorId = Objects.requireNonNull(tutorId, "tutorId es obligatorio");
        this.startTime = Objects.requireNonNull(startTime, "startTime es obligatorio");
        this.endTime = Objects.requireNonNull(endTime, "endTime es obligatorio");
        if (!startTime.isBefore(endTime)) {
            throw new DomainRuleException("RN-09", "La hora de inicio debe ser anterior a la hora de fin.");
        }
        this.status = TimeSlotStatus.FREE;
    }

    public static TimeSlot createWithoutOverlap(
        UUID id,
        UUID tutorId,
        LocalDateTime startTime,
        LocalDateTime endTime,
        List<TimeSlot> existingSlots
    ) {
        TimeSlot candidate = new TimeSlot(id, tutorId, startTime, endTime);
        if (existingSlots != null) {
            for (TimeSlot existing : existingSlots) {
                if (candidate.overlapsWith(existing)) {
                    throw new DomainRuleException(
                        "RN-09",
                        "Existe un cruce horario con otro espacio del mismo tutor."
                    );
                }
            }
        }
        return candidate;
    }

    public boolean overlapsWith(TimeSlot other) {
        if (other == null || !this.tutorId.equals(other.tutorId)) {
            return false;
        }
        return this.startTime.isBefore(other.endTime) && other.startTime.isBefore(this.endTime);
    }

    public void reserve() {
        if (this.status == TimeSlotStatus.RESERVED) {
            throw new DomainRuleException("RN-10", "El espacio horario ya se encuentra reservado.");
        }
        this.status = TimeSlotStatus.RESERVED;
    }

    public void release() {
        this.status = TimeSlotStatus.FREE;
    }

    public boolean isFree() {
        return this.status == TimeSlotStatus.FREE;
    }

    public UUID getId() {
        return id;
    }

    public UUID getTutorId() {
        return tutorId;
    }

    public LocalDateTime getStartTime() {
        return startTime;
    }

    public LocalDateTime getEndTime() {
        return endTime;
    }

    public TimeSlotStatus getStatus() {
        return status;
    }
}
