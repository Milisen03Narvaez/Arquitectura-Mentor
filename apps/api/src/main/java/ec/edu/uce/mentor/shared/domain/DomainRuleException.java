package ec.edu.uce.mentor.shared.domain;

public class DomainRuleException extends RuntimeException {

    private final String ruleCode;

    public DomainRuleException(String ruleCode, String message) {
        super("[" + ruleCode + "] " + message);
        this.ruleCode = ruleCode;
    }

    public String getRuleCode() {
        return ruleCode;
    }
}
