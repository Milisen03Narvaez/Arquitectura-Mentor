# Diagramas de Arquitectura C4 y Context Map — Mentor UCE

Este documento describe la arquitectura del sistema **Mentor** (plataforma web de tutorías entre pares de la Universidad Central del Ecuador - UCE), estructurada como un **Monolito Modular con Domain-Driven Design (DDD)** en el backend y aplicaciones desacopladas en el frontend.

## 1. Diagrama C4 — Nivel 1: Contexto del Sistema

```mermaid
flowchart TB
    Student["Estudiante UCE<br/>(Solicita tutorías, paga, reseña)"]
    Tutor["Tutor Par UCE<br/>(Publica servicios, gestiona agenda, dicta sesiones)"]
    Admin["Administrador UCE<br/>(Define tope por hora, modera servicios y reportes)"]

    Mentor["Sistema Mentor UCE<br/>(Plataforma de tutorías entre pares)"]

    Mail["Servicio de Correo Institucional<br/>(@uce.edu.ec)"]
    Video["Proveedor de Salas Virtuales<br/>(Generación de enlaces ONLINE)"]
    PayGW["Pasarela / Custodia de Pagos<br/>(Retención y liberación sin comisión)"]

    Student -->|"Busca tutorías, reserva, chatea y califica"| Mentor
    Tutor -->|"Publica servicios, define horarios y confirma"| Mentor
    Admin -->|"Configura HourlyCap y modera"| Mentor

    Mentor -->|"Envía verificación @uce.edu.ec"| Mail
    Mentor -->|"Solicita sala virtual al confirmar"| Video
    Mentor -->|"Retiene y libera pagos"| PayGW
```

## 2. Diagrama C4 — Nivel 2: Contenedores

```mermaid
flowchart LR
    User["Estudiante / Tutor / Admin<br/>(Navegador Web)"]

    subgraph Monorepo ["Monorepo Arquitectura-Mentor"]
        Landing["apps/landing<br/>Astro + Tailwind CSS<br/>(Landing pública SEO)"]
        WebApp["apps/web<br/>React + Vite + TypeScript<br/>(SPA Modular por Features)"]
        API["apps/api<br/>Spring Boot 3.4+ · Java 21<br/>(Monolito Modular DDD)"]
        DB[("Base de Datos Relacional<br/>PostgreSQL / Esquemas por Contexto")]
    end

    User -->|"HTTPS"| Landing
    User -->|"HTTPS"| WebApp
    WebApp -->|"REST / JSON"| API
    API -->|"JDBC / JPA (Infrastructure)"| DB
```

## 3. Diagrama C4 — Nivel 3: Arquitectura Interna por Capas (por Bounded Context)

Cada Bounded Context dentro de `apps/api/src/main/java/ec/edu/uce/mentor/<contexto>/` respeta la regla estricta de aislamiento de dominio:

```mermaid
flowchart TB
    Presentation["presentation/<br/>Controllers, DTOs Request/Response"]
    Application["application/<br/>Use Cases, Application Services, Ports"]
    Domain["domain/<br/>Java 21 PURO (Agregados, Value Objects, DomainRuleException)<br/>SIN Spring, JPA ni librerías externas"]
    Infrastructure["infrastructure/<br/>Repositorios JPA, Adaptadores externos, Configuración"]

    Presentation --> Application
    Application --> Domain
    Infrastructure --> Domain
    Infrastructure --> Application
```

## 4. Context Map — Bounded Contexts y Relaciones DDD

```mermaid
flowchart LR
    Identity["identity<br/>(Account, InstitutionalEmail)"]
    Services["services<br/>(TutoringService, TimeSlot, HourlyCap)"]
    Bookings["bookings<br/>(Booking, BookingStatus, CompletionCode)"]
    Payments["payments<br/>(Payment: HELD, RELEASED, REFUNDED)"]
    Messaging["messaging<br/>(Mensajería Estudiante-Tutor)"]
    Reviews["reviews<br/>(Review: 1..5 estrellas)"]
    Admin["admin<br/>(Report, Moderación, Tope)"]

    Identity -->|"Published Language (AccountId, Verified, Roles)"| Services
    Identity -->|"Published Language (AccountId, Verified)"| Bookings
    Services -->|"Customer-Supplier (TutoringService, TimeSlot)"| Bookings
    Bookings -->|"Domain Events (Confirmed, Cancelled, Completed)"| Payments
    Bookings -->|"Conformist (BookingCompleted)"| Reviews
    Bookings -->|"Contexto de Sesión"| Messaging
    Admin -->|"Open Host / Governing Rules (HourlyCap, HideService)"| Services
    Admin -->|"Modera reportes"| Reviews
```
