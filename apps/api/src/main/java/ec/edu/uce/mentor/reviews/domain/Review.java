package ec.edu.uce.mentor.reviews.domain;

import ec.edu.uce.mentor.bookings.domain.BookingStatus;
import ec.edu.uce.mentor.shared.domain.DomainRuleException;

import java.util.Objects;
import java.util.UUID;

public class Review {

    private final UUID id;
    private final UUID bookingId;
    private final UUID studentId;
    private final int rating;
    private final String comment;

    public Review(
            UUID id,
            UUID bookingId,
            UUID studentId,
            BookingStatus bookingStatus,
            boolean alreadyReviewed,
            int rating,
            String comment
    ) {
        this.id = Objects.requireNonNull(id, "El id de la reseña es obligatorio.");
        this.bookingId = Objects.requireNonNull(bookingId, "El id de la reserva es obligatorio.");
        this.studentId = Objects.requireNonNull(studentId, "El id del estudiante es obligatorio.");

        if (bookingStatus != BookingStatus.COMPLETED) {
            throw new DomainRuleException("RN-21", "Solo se puede reseñar cuando la reserva está COMPLETED.");
        }
        if (alreadyReviewed) {
            throw new DomainRuleException("RN-21", "Solo se permite una única reseña por reserva.");
        }
        if (rating < 1 || rating > 5) {
            throw new DomainRuleException("RN-21", "La calificación debe estar entre 1 y 5 estrellas.");
        }

        this.rating = rating;
        this.comment = comment == null ? "" : comment.trim();
    }

    public static Review create(
            UUID id,
            UUID bookingId,
            UUID studentId,
            BookingStatus bookingStatus,
            int rating,
            String comment,
            boolean alreadyReviewed
    ) {
        return new Review(id, bookingId, studentId, bookingStatus, alreadyReviewed, rating, comment);
    }

    public UUID getId() {
        return id;
    }

    public UUID getBookingId() {
        return bookingId;
    }

    public UUID getStudentId() {
        return studentId;
    }

    public int getRating() {
        return rating;
    }

    public String getComment() {
        return comment;
    }
}
