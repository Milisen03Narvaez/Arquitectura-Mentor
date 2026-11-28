package ec.edu.uce.mentor.bookings.domain;

import ec.edu.uce.mentor.shared.domain.DomainRuleException;

public record CompletionCode(String value) {

    public CompletionCode {
        if (value == null || value.isBlank()) {
            throw new DomainRuleException("RN-18", "El código de cierre no puede estar vacío.");
        }
        value = value.trim();
    }

    public boolean matches(String providedCode) {
        return providedCode != null && this.value.equals(providedCode.trim());
    }
}
