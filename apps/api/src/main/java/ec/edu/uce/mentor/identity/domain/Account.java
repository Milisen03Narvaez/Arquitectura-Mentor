package ec.edu.uce.mentor.identity.domain;

import ec.edu.uce.mentor.shared.domain.DomainRuleException;
import java.util.Collections;
import java.util.EnumSet;
import java.util.Objects;
import java.util.Set;
import java.util.UUID;

public class Account {

    private final UUID id;
    private final InstitutionalEmail email;
    private boolean verified;
    private final EnumSet<Role> roles;

    public Account(UUID id, InstitutionalEmail email) {
        this.id = Objects.requireNonNull(id, "id es obligatorio");
        this.email = Objects.requireNonNull(email, "email es obligatorio");
        this.verified = false;
        this.roles = EnumSet.of(Role.STUDENT);
    }

    public void verify() {
        this.verified = true;
    }

    public void ensureVerified() {
        if (!verified) {
            throw new DomainRuleException(
                "RN-03",
                "La cuenta debe estar verificada para realizar operaciones en la plataforma."
            );
        }
    }

    public void enableTutorRole() {
        ensureVerified();
        this.roles.add(Role.TUTOR);
    }

    public void grantDualRole() {
        this.roles.add(Role.STUDENT);
        this.roles.add(Role.TUTOR);
    }

    public UUID getId() {
        return id;
    }

    public InstitutionalEmail getEmail() {
        return email;
    }

    public boolean isVerified() {
        return verified;
    }

    public Set<Role> getRoles() {
        return Collections.unmodifiableSet(roles);
    }
}
