package ec.edu.uce.mentor.messaging.domain;

import ec.edu.uce.mentor.shared.domain.DomainRuleException;

import java.time.LocalDateTime;
import java.util.Objects;
import java.util.UUID;

public class Message {

    private final UUID id;
    private final UUID bookingId;
    private final UUID senderId;
    private final String content;
    private final LocalDateTime sentAt;

    public Message(UUID id, UUID bookingId, UUID senderId, String content, LocalDateTime sentAt) {
        this.id = Objects.requireNonNull(id, "El id del mensaje es obligatorio.");
        this.bookingId = Objects.requireNonNull(bookingId, "El id de la reserva es obligatorio.");
        this.senderId = Objects.requireNonNull(senderId, "El id del remitente es obligatorio.");
        this.sentAt = Objects.requireNonNull(sentAt, "La fecha de envío es obligatoria.");
        if (content == null || content.isBlank()) {
            throw new DomainRuleException("MSG-01", "El contenido del mensaje no puede estar vacío.");
        }
        this.content = content.trim();
    }

    public UUID getId() {
        return id;
    }

    public UUID getBookingId() {
        return bookingId;
    }

    public UUID getSenderId() {
        return senderId;
    }

    public String getContent() {
        return content;
    }

    public LocalDateTime getSentAt() {
        return sentAt;
    }
}
