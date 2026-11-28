package ec.edu.uce.mentor.identity.domain;

import ec.edu.uce.mentor.shared.domain.DomainRuleException;
import java.util.Locale;
import java.util.Objects;

public final class InstitutionalEmail {

    private static final String REQUIRED_DOMAIN = "@uce.edu.ec";

    private final String value;

    public InstitutionalEmail(String rawEmail) {
        if (rawEmail == null || rawEmail.isBlank()) {
            throw new DomainRuleException("RN-01", "El correo institucional es obligatorio.");
        }
        String normalized = rawEmail.trim().toLowerCase(Locale.ROOT);
        int atIndex = normalized.indexOf('@');
        if (atIndex <= 0 || atIndex != normalized.lastIndexOf('@') || !normalized.endsWith(REQUIRED_DOMAIN)) {
            throw new DomainRuleException(
                "RN-01",
                "Solo se permiten correos institucionales terminados en @uce.edu.ec."
            );
        }
        this.value = normalized;
    }

    public String getValue() {
        return value;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof InstitutionalEmail that)) return false;
        return Objects.equals(value, that.value);
    }

    @Override
    public int hashCode() {
        return Objects.hash(value);
    }

    @Override
    public String toString() {
        return value;
    }
}
