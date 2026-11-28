package ec.edu.uce.mentor.services.domain;

import ec.edu.uce.mentor.shared.domain.DomainRuleException;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.Objects;

public class HourlyCap {

    private BigDecimal maxHourlyRate;

    public HourlyCap(BigDecimal initialCap) {
        this.maxHourlyRate = validatePositive(initialCap);
    }

    public void updateCap(BigDecimal newCap, boolean isAdministrator) {
        if (!isAdministrator) {
            throw new DomainRuleException(
                "RN-08",
                "Solo un Administrator puede modificar el tope máximo por hora."
            );
        }
        this.maxHourlyRate = validatePositive(newCap);
    }

    private BigDecimal validatePositive(BigDecimal value) {
        if (value == null || value.compareTo(BigDecimal.ZERO) <= 0) {
            throw new DomainRuleException("RN-08", "El tope máximo por hora debe ser mayor a cero.");
        }
        return value.setScale(2, RoundingMode.HALF_UP);
    }

    public BigDecimal getMaxHourlyRate() {
        return maxHourlyRate;
    }

    public boolean isExceededBy(BigDecimal price) {
        Objects.requireNonNull(price, "price es obligatorio");
        return price.compareTo(maxHourlyRate) > 0;
    }
}
