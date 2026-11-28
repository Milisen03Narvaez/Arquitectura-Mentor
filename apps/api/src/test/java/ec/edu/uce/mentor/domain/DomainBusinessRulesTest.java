package ec.edu.uce.mentor.domain;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ec.edu.uce.mentor.admin.domain.Report;
import ec.edu.uce.mentor.admin.domain.ReportStatus;
import ec.edu.uce.mentor.bookings.domain.Booking;
import ec.edu.uce.mentor.bookings.domain.BookingStatus;
import ec.edu.uce.mentor.identity.domain.Account;
import ec.edu.uce.mentor.identity.domain.InstitutionalEmail;
import ec.edu.uce.mentor.identity.domain.Role;
import ec.edu.uce.mentor.payments.domain.Payment;
import ec.edu.uce.mentor.payments.domain.PaymentStatus;
import ec.edu.uce.mentor.reviews.domain.Review;
import ec.edu.uce.mentor.services.domain.HourlyCap;
import ec.edu.uce.mentor.services.domain.Modality;
import ec.edu.uce.mentor.services.domain.TimeSlot;
import ec.edu.uce.mentor.services.domain.TimeSlotStatus;
import ec.edu.uce.mentor.services.domain.TutoringService;
import ec.edu.uce.mentor.shared.domain.DomainRuleException;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import org.junit.jupiter.api.Test;

class DomainBusinessRulesTest {

    private static final HourlyCap DEFAULT_CAP = new HourlyCap(new BigDecimal("15.00"));

    @Test
    void RN_01_debePermitirSoloCorreoInstitucionalUce() {
        InstitutionalEmail valid = new InstitutionalEmail("Estudiante.Uce@UCE.EDU.EC");
        assertEquals("estudiante.uce@uce.edu.ec", valid.getValue());

        assertThrows(DomainRuleException.class, () -> new InstitutionalEmail("usuario@gmail.com"));
        assertThrows(DomainRuleException.class, () -> new InstitutionalEmail("@uce.edu.ec"));
        assertThrows(DomainRuleException.class, () -> new InstitutionalEmail(" "));
    }

    @Test
    void RN_02_cuentaNuevaIniciaNoVerificada() {
        Account account = new Account(UUID.randomUUID(), new InstitutionalEmail("ana@uce.edu.ec"));
        assertFalse(account.isVerified());

        account.verify();
        assertTrue(account.isVerified());
    }

    @Test
    void RN_03_cuentaNoVerificadaBloqueaOperaciones() {
        Account account = new Account(UUID.randomUUID(), new InstitutionalEmail("luis@uce.edu.ec"));
        assertThrows(DomainRuleException.class, account::ensureVerified);
        assertThrows(DomainRuleException.class, account::enableTutorRole);

        account.verify();
        assertDoesNotThrow(account::ensureVerified);
        account.enableTutorRole();
        assertTrue(account.getRoles().contains(Role.STUDENT));
        assertTrue(account.getRoles().contains(Role.TUTOR));
    }

    @Test
    void RN_05_tutoringServiceExigeMateriaDescripcionModalidadYDuracion() {
        UUID tutorId = UUID.randomUUID();
        assertThrows(
            DomainRuleException.class,
            () -> new TutoringService(UUID.randomUUID(), tutorId, "", "Desc", Modality.ONLINE, 60, null, DEFAULT_CAP)
        );
        assertThrows(
            DomainRuleException.class,
            () -> new TutoringService(UUID.randomUUID(), tutorId, "Cálculo", " ", Modality.ONLINE, 60, null, DEFAULT_CAP)
        );
        assertThrows(
            DomainRuleException.class,
            () -> new TutoringService(UUID.randomUUID(), tutorId, "Cálculo", "Desc", null, 60, null, DEFAULT_CAP)
        );
        assertThrows(
            DomainRuleException.class,
            () -> new TutoringService(UUID.randomUUID(), tutorId, "Cálculo", "Desc", Modality.IN_PERSON, 0, null, DEFAULT_CAP)
        );
    }

    @Test
    void RN_06_precioNullSeAsignaComoGratuito() {
        TutoringService service = new TutoringService(
            UUID.randomUUID(),
            UUID.randomUUID(),
            "Álgebra Lineal",
            "Tutoría solidaria",
            Modality.IN_PERSON,
            60,
            null,
            DEFAULT_CAP
        );
        assertEquals(new BigDecimal("0.00"), service.getHourlyPrice());
    }

    @Test
    void RN_07_rechazaPrecioMayorAlTopePorHora() {
        assertThrows(
            DomainRuleException.class,
            () -> new TutoringService(
                UUID.randomUUID(),
                UUID.randomUUID(),
                "Arquitectura",
                "DDD avanzado",
                Modality.ONLINE,
                60,
                new BigDecimal("20.00"),
                DEFAULT_CAP
            )
        );
    }

    @Test
    void RN_08_hourlyCapSoloEditablePorAdministrator() {
        HourlyCap cap = new HourlyCap(new BigDecimal("15.00"));
        assertThrows(DomainRuleException.class, () -> cap.updateCap(new BigDecimal("18.00"), false));

        cap.updateCap(new BigDecimal("18.00"), true);
        assertEquals(new BigDecimal("18.00"), cap.getMaxHourlyRate());
    }

    @Test
    void RN_09_timeSlotImpideCruceHorarioDelMismoTutor() {
        UUID tutorId = UUID.randomUUID();
        LocalDateTime base = LocalDateTime.of(2026, 12, 1, 9, 0);
        TimeSlot slot1 = new TimeSlot(UUID.randomUUID(), tutorId, base, base.plusHours(2));

        assertThrows(
            DomainRuleException.class,
            () -> TimeSlot.createWithoutOverlap(
                UUID.randomUUID(),
                tutorId,
                base.plusHours(1),
                base.plusHours(3),
                List.of(slot1)
            )
        );

        TimeSlot slot2 = TimeSlot.createWithoutOverlap(
            UUID.randomUUID(),
            tutorId,
            base.plusHours(2),
            base.plusHours(3),
            List.of(slot1)
        );
        assertEquals(TimeSlotStatus.FREE, slot2.getStatus());
    }

    @Test
    void RN_12_confirmarReservaBloqueaTimeSlotDeFormaExclusiva() {
        UUID tutorId = UUID.randomUUID();
        UUID studentId = UUID.randomUUID();
        TutoringService service = createService(tutorId, Modality.IN_PERSON);
        TimeSlot slot = createFutureSlot(tutorId, LocalDateTime.of(2026, 12, 5, 10, 0));

        Booking booking = new Booking(
            UUID.randomUUID(),
            studentId,
            service,
            slot,
            LocalDateTime.of(2026, 12, 1, 10, 0),
            "UCE-123"
        );
        booking.confirm(tutorId);

        assertEquals(TimeSlotStatus.RESERVED, slot.getStatus());
        assertThrows(
            DomainRuleException.class,
            () -> new Booking(
                UUID.randomUUID(),
                UUID.randomUUID(),
                service,
                slot,
                LocalDateTime.of(2026, 12, 1, 11, 0),
                "UCE-999"
            )
        );
    }

    @Test
    void RN_13_soloTutorDuenoPuedeConfirmarReserva() {
        UUID tutorId = UUID.randomUUID();
        UUID otherTutorId = UUID.randomUUID();
        TutoringService service = createService(tutorId, Modality.ONLINE);
        TimeSlot slot = createFutureSlot(tutorId, LocalDateTime.of(2026, 12, 5, 10, 0));

        Booking booking = new Booking(
            UUID.randomUUID(),
            UUID.randomUUID(),
            service,
            slot,
            LocalDateTime.of(2026, 12, 1, 10, 0),
            "CODE-1"
        );

        assertThrows(DomainRuleException.class, () -> booking.confirm(otherTutorId));
    }

    @Test
    void RN_14_expiraSolicitudPendingTrasSeisHoras() {
        UUID tutorId = UUID.randomUUID();
        LocalDateTime createdAt = LocalDateTime.of(2026, 12, 1, 8, 0);
        Booking booking = new Booking(
            UUID.randomUUID(),
            UUID.randomUUID(),
            createService(tutorId, Modality.ONLINE),
            createFutureSlot(tutorId, LocalDateTime.of(2026, 12, 5, 10, 0)),
            createdAt,
            "CODE-6H"
        );

        booking.expireIfElapsed(createdAt.plusHours(5).plusMinutes(59));
        assertEquals(BookingStatus.PENDING, booking.getStatus());

        booking.expireIfElapsed(createdAt.plusHours(6));
        assertEquals(BookingStatus.EXPIRED, booking.getStatus());
    }

    @Test
    void RN_15_soportaTodosLosEstadosDelCicloDeReserva() {
        assertEquals(7, BookingStatus.values().length);
        assertNotNull(BookingStatus.valueOf("PENDING"));
        assertNotNull(BookingStatus.valueOf("CONFIRMED"));
        assertNotNull(BookingStatus.valueOf("REJECTED"));
        assertNotNull(BookingStatus.valueOf("CANCELLED"));
        assertNotNull(BookingStatus.valueOf("EXPIRED"));
        assertNotNull(BookingStatus.valueOf("COMPLETED"));
        assertNotNull(BookingStatus.valueOf("NO_SHOW"));
    }

    @Test
    void RN_16_confirmarModalidadOnlineGeneraVirtualRoomUrl() {
        UUID tutorId = UUID.randomUUID();
        Booking onlineBooking = new Booking(
            UUID.randomUUID(),
            UUID.randomUUID(),
            createService(tutorId, Modality.ONLINE),
            createFutureSlot(tutorId, LocalDateTime.of(2026, 12, 5, 10, 0)),
            LocalDateTime.of(2026, 12, 1, 10, 0),
            "CODE-ON"
        );
        onlineBooking.confirm(tutorId);
        assertNotNull(onlineBooking.getVirtualRoomUrl());

        Booking inPersonBooking = new Booking(
            UUID.randomUUID(),
            UUID.randomUUID(),
            createService(tutorId, Modality.IN_PERSON),
            createFutureSlot(tutorId, LocalDateTime.of(2026, 12, 6, 10, 0)),
            LocalDateTime.of(2026, 12, 1, 10, 0),
            "CODE-IN"
        );
        inPersonBooking.confirm(tutorId);
        assertNull(inPersonBooking.getVirtualRoomUrl());
    }

    @Test
    void RN_18_cierreValidaCompletionCodeExacto() {
        UUID tutorId = UUID.randomUUID();
        Booking booking = new Booking(
            UUID.randomUUID(),
            UUID.randomUUID(),
            createService(tutorId, Modality.ONLINE),
            createFutureSlot(tutorId, LocalDateTime.of(2026, 12, 5, 10, 0)),
            LocalDateTime.of(2026, 12, 1, 10, 0),
            "UCE-777"
        );
        booking.confirm(tutorId);

        assertThrows(DomainRuleException.class, () -> booking.closeTutoring("WRONG"));
        booking.closeTutoring("UCE-777");
        assertEquals(BookingStatus.COMPLETED, booking.getStatus());
    }

    @Test
    void RN_19_cierreHabilitaLiberacionDePagoSinComisionYResena() {
        UUID tutorId = UUID.randomUUID();
        Booking booking = new Booking(
            UUID.randomUUID(),
            UUID.randomUUID(),
            createService(tutorId, Modality.ONLINE),
            createFutureSlot(tutorId, LocalDateTime.of(2026, 12, 5, 10, 0)),
            LocalDateTime.of(2026, 12, 1, 10, 0),
            "UCE-888"
        );
        booking.confirm(tutorId);
        booking.closeTutoring("UCE-888");

        assertTrue(booking.isPaymentReleased());
        assertTrue(booking.isReviewEnabled());

        Payment payment = new Payment(UUID.randomUUID(), booking.getId(), new BigDecimal("10.00"));
        assertEquals(PaymentStatus.HELD, payment.getStatus());
        payment.release(booking.getStatus() == BookingStatus.COMPLETED);
        assertEquals(PaymentStatus.RELEASED, payment.getStatus());
        assertEquals(new BigDecimal("0.00"), payment.getCommission());
        assertEquals(new BigDecimal("10.00"), payment.getNetAmount());
    }

    @Test
    void RN_21_resenaUnicaDe1A5SoloCuandoReservaEstaCompleted() {
        UUID bookingId = UUID.randomUUID();
        UUID studentId = UUID.randomUUID();

        assertThrows(
            DomainRuleException.class,
            () -> Review.create(UUID.randomUUID(), bookingId, studentId, BookingStatus.CONFIRMED, 5, "Bien", false)
        );
        assertThrows(
            DomainRuleException.class,
            () -> Review.create(UUID.randomUUID(), bookingId, studentId, BookingStatus.COMPLETED, 6, "Excelente", false)
        );
        assertThrows(
            DomainRuleException.class,
            () -> Review.create(UUID.randomUUID(), bookingId, studentId, BookingStatus.COMPLETED, 4, "Duplicada", true)
        );

        Review review = Review.create(
            UUID.randomUUID(),
            bookingId,
            studentId,
            BookingStatus.COMPLETED,
            5,
            "Muy clara la tutoría",
            false
        );
        assertEquals(5, review.getRating());
    }

    @Test
    void RN_22_moderacionOcultaServicioSoloPorAdmin() {
        TutoringService service = createService(UUID.randomUUID(), Modality.ONLINE);
        assertThrows(DomainRuleException.class, () -> service.hideByModeration(false));

        service.hideByModeration(true);
        assertTrue(service.isHidden());
    }

    @Test
    void RN_23_reporteRegistraEstadoYDecisionAdministrativa() {
        Report report = new Report(UUID.randomUUID(), UUID.randomUUID(), UUID.randomUUID(), "Contenido inapropiado");
        assertEquals(ReportStatus.OPEN, report.getStatus());

        assertThrows(
            DomainRuleException.class,
            () -> report.resolve(UUID.randomUUID(), false, "Ocultado", LocalDateTime.now())
        );

        report.resolve(UUID.randomUUID(), true, "Servicio ocultado por moderación", LocalDateTime.now());
        assertEquals(ReportStatus.RESOLVED, report.getStatus());
        assertEquals("Servicio ocultado por moderación", report.getDecisionRecord());
    }

    @Test
    void RN_24_impideQueTutorReserveSuPropioServicio() {
        UUID tutorId = UUID.randomUUID();
        TutoringService service = createService(tutorId, Modality.ONLINE);
        TimeSlot slot = createFutureSlot(tutorId, LocalDateTime.of(2026, 12, 5, 10, 0));

        assertThrows(
            DomainRuleException.class,
            () -> new Booking(
                UUID.randomUUID(),
                tutorId,
                service,
                slot,
                LocalDateTime.of(2026, 12, 1, 10, 0),
                "SELF-1"
            )
        );
    }

    @Test
    void RN_25_cancelacionGratuitaHasta24hAntesYConPenalizacionSiFaltaMenos() {
        UUID tutorId = UUID.randomUUID();
        LocalDateTime slotStart = LocalDateTime.of(2026, 12, 10, 14, 0);

        TimeSlot freeSlot = createFutureSlot(tutorId, slotStart);
        Booking freeCancelBooking = new Booking(
            UUID.randomUUID(),
            UUID.randomUUID(),
            createService(tutorId, Modality.ONLINE),
            freeSlot,
            LocalDateTime.of(2026, 12, 1, 10, 0),
            "CANC-1"
        );
        freeCancelBooking.confirm(tutorId);
        freeCancelBooking.cancel(slotStart.minusHours(24));
        assertFalse(freeCancelBooking.isPenaltyApplied());
        assertEquals(BookingStatus.CANCELLED, freeCancelBooking.getStatus());
        assertEquals(TimeSlotStatus.FREE, freeSlot.getStatus());

        TimeSlot penalizedSlot = createFutureSlot(tutorId, slotStart);
        Booking lateCancelBooking = new Booking(
            UUID.randomUUID(),
            UUID.randomUUID(),
            createService(tutorId, Modality.ONLINE),
            penalizedSlot,
            LocalDateTime.of(2026, 12, 1, 10, 0),
            "CANC-2"
        );
        lateCancelBooking.confirm(tutorId);
        lateCancelBooking.cancel(slotStart.minusHours(23));
        assertTrue(lateCancelBooking.isPenaltyApplied());
        assertEquals(BookingStatus.CANCELLED, lateCancelBooking.getStatus());
        assertEquals(TimeSlotStatus.FREE, penalizedSlot.getStatus());
    }

    private TutoringService createService(UUID tutorId, Modality modality) {
        return new TutoringService(
            UUID.randomUUID(),
            tutorId,
            "Arquitectura de Software",
            "Sesión práctica de DDD",
            modality,
            60,
            new BigDecimal("10.00"),
            DEFAULT_CAP
        );
    }

    private TimeSlot createFutureSlot(UUID tutorId, LocalDateTime start) {
        return new TimeSlot(UUID.randomUUID(), tutorId, start, start.plusHours(1));
    }
}
