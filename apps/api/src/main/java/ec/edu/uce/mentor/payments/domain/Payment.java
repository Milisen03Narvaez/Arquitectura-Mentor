package ec.edu.uce.mentor.payments.domain;

import ec.edu.uce.mentor.shared.domain.DomainRuleException;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.Objects;
import java.util.UUID;

public class Payment {

    private final UUID id;
    private final UUID bookingId;
    private final BigDecimal amount;
    private final BigDecimal commission;
    private PaymentStatus status;

    public Payment(UUID id, UUID bookingId, BigDecimal amount) {
        this.id = Objects.requireNonNull(id, "El id del pago es obligatorio.");
        this.bookingId = Objects.requireNonNull(bookingId, "El id de la reserva es obligatorio.");
        Objects.requireNonNull(amount, "El monto del pago es obligatorio.");
        if (amount.compareTo(BigDecimal.ZERO) < 0) {
            throw new DomainRuleException("RN-20", "El monto del pago no puede ser negativo.");
        }
        this.amount = amount.setScale(2, RoundingMode.HALF_UP);
        this.commission = BigDecimal.ZERO.setScale(2, RoundingMode.HALF_UP); // RN-20: sin comisión
        this.status = PaymentStatus.HELD;
    }

    public void release() {
        if (this.status != PaymentStatus.HELD) {
            throw new DomainRuleException("RN-20", "Solo un pago en estado HELD puede liberarse.");
        }
        this.status = PaymentStatus.RELEASED;
    }

    public void release(boolean bookingCompleted) {
        if (!bookingCompleted) {
            throw new DomainRuleException("RN-19", "El pago solo se libera cuando la reserva está COMPLETED.");
        }
        release();
    }

    public void refund() {
        if (this.status != PaymentStatus.HELD) {
            throw new DomainRuleException("RN-20", "Solo un pago en estado HELD puede reembolsarse.");
        }
        this.status = PaymentStatus.REFUNDED;
    }

    public UUID getId() {
        return id;
    }

    public UUID getBookingId() {
        return bookingId;
    }

    public BigDecimal getAmount() {
        return amount;
    }

    public BigDecimal getCommission() {
        return commission;
    }

    public BigDecimal getNetPayout() {
        return amount.subtract(commission);
    }

    public BigDecimal getNetAmount() {
        return getNetPayout();
    }

    public PaymentStatus getStatus() {
        return status;
    }
}
