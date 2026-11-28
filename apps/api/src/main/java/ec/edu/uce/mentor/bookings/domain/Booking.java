package ec.edu.uce.mentor.bookings.domain;

import ec.edu.uce.mentor.services.domain.Modality;
import ec.edu.uce.mentor.services.domain.TimeSlot;
import ec.edu.uce.mentor.services.domain.TimeSlotStatus;
import ec.edu.uce.mentor.services.domain.TutoringService;
import ec.edu.uce.mentor.shared.domain.DomainRuleException;
import java.time.LocalDateTime;
import java.util.Objects;
import java.util.UUID;

public class Booking {

    private static final int EXPIRATION_HOURS = 6;
    private static final int FREE_CANCELLATION_HOURS = 24;

    private final UUID id;
    private final UUID studentId;
    private final UUID tutorId;
    private final TutoringService service;
    private final TimeSlot timeSlot;
    private final LocalDateTime createdAt;
    private final String completionCode;

    private BookingStatus status;
    private String virtualRoomUrl;
    private boolean penaltyApplied;
    private boolean paymentReleased;
    private boolean reviewEnabled;

    public Booking(
        UUID id,
        UUID studentId,
        TutoringService service,
        TimeSlot timeSlot,
        LocalDateTime createdAt,
        String completionCode
    ) {
        this.id = Objects.requireNonNull(id, "id es obligatorio");
        this.studentId = Objects.requireNonNull(studentId, "studentId es obligatorio");
        this.service = Objects.requireNonNull(service, "service es obligatorio");
        this.timeSlot = Objects.requireNonNull(timeSlot, "timeSlot es obligatorio");
        this.createdAt = Objects.requireNonNull(createdAt, "createdAt es obligatorio");
        if (completionCode == null || completionCode.isBlank()) {
            throw new DomainRuleException("RN-18", "El código de cierre (CompletionCode) es obligatorio.");
        }
        this.tutorId = service.getTutorId();

        if (this.studentId.equals(this.tutorId)) {
            throw new DomainRuleException("RN-24", "Un tutor no puede reservar su propio servicio.");
        }
        if (this.timeSlot.getStatus() == TimeSlotStatus.RESERVED) {
            throw new DomainRuleException("RN-10", "No se puede solicitar un espacio horario ya reservado.");
        }

        this.completionCode = completionCode.trim();
        this.status = BookingStatus.PENDING;
        this.penaltyApplied = false;
        this.paymentReleased = false;
        this.reviewEnabled = false;
    }

    public void confirm(UUID actorTutorId) {
        if (!this.tutorId.equals(actorTutorId)) {
            throw new DomainRuleException(
                "RN-13",
                "Solo el tutor dueño del servicio puede confirmar la reserva."
            );
        }
        if (this.status != BookingStatus.PENDING) {
            throw new DomainRuleException(
                "RN-15",
                "Solo se puede confirmar una reserva en estado PENDING."
            );
        }
        // RN-12: bloqueo exclusivo del TimeSlot al confirmar
        this.timeSlot.reserve();
        this.status = BookingStatus.CONFIRMED;

        // RN-16: generación automática de sala virtual si la modalidad es ONLINE
        if (this.service.getModality() == Modality.ONLINE) {
            this.virtualRoomUrl = "https://meet.mentor.uce.edu.ec/room/" + this.id;
        }
    }

    public void reject(UUID actorTutorId) {
        if (!this.tutorId.equals(actorTutorId)) {
            throw new DomainRuleException("RN-13", "Solo el tutor dueño puede rechazar la reserva.");
        }
        if (this.status != BookingStatus.PENDING) {
            throw new DomainRuleException("RN-15", "Solo se puede rechazar una reserva PENDING.");
        }
        this.status = BookingStatus.REJECTED;
    }

    public void expireIfElapsed(LocalDateTime now) {
        Objects.requireNonNull(now, "now es obligatorio");
        if (this.status == BookingStatus.PENDING && !now.isBefore(this.createdAt.plusHours(EXPIRATION_HOURS))) {
            this.status = BookingStatus.EXPIRED;
        }
    }

    public void cancel(LocalDateTime cancelTime) {
        Objects.requireNonNull(cancelTime, "cancelTime es obligatorio");
        if (this.status != BookingStatus.PENDING && this.status != BookingStatus.CONFIRMED) {
            throw new DomainRuleException(
                "RN-15",
                "Solo se pueden cancelar reservas en estado PENDING o CONFIRMED."
            );
        }

        LocalDateTime freeCancellationDeadline = this.timeSlot.getStartTime().minusHours(FREE_CANCELLATION_HOURS);
        this.penaltyApplied = cancelTime.isAfter(freeCancellationDeadline);
        this.status = BookingStatus.CANCELLED;
        this.timeSlot.release();
    }

    public void closeTutoring(String providedCode) {
        if (this.status != BookingStatus.CONFIRMED) {
            throw new DomainRuleException(
                "RN-18",
                "Solo se puede cerrar una tutoría que esté en estado CONFIRMED."
            );
        }
        if (providedCode == null || !this.completionCode.equals(providedCode.trim())) {
            throw new DomainRuleException(
                "RN-18",
                "El código de cierre proporcionado no coincide con el CompletionCode de la reserva."
            );
        }
        this.status = BookingStatus.COMPLETED;
        this.paymentReleased = true;
        this.reviewEnabled = true;
    }

    public void markNoShow() {
        if (this.status != BookingStatus.CONFIRMED) {
            throw new DomainRuleException("RN-15", "Solo una reserva CONFIRMED puede pasar a NO_SHOW.");
        }
        this.status = BookingStatus.NO_SHOW;
    }

    public UUID getId() {
        return id;
    }

    public UUID getStudentId() {
        return studentId;
    }

    public UUID getTutorId() {
        return tutorId;
    }

    public TutoringService getService() {
        return service;
    }

    public TimeSlot getTimeSlot() {
        return timeSlot;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public String getCompletionCode() {
        return completionCode;
    }

    public BookingStatus getStatus() {
        return status;
    }

    public String getVirtualRoomUrl() {
        return virtualRoomUrl;
    }

    public boolean isPenaltyApplied() {
        return penaltyApplied;
    }

    public boolean isPaymentReleased() {
        return paymentReleased;
    }

    public boolean isReviewEnabled() {
        return reviewEnabled;
    }
}
