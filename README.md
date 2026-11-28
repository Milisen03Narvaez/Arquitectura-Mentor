# Mentor UCE — Plataforma de Tutorías entre Pares

Plataforma web de tutorías entre pares para la **Universidad Central del Ecuador (UCE)**, diseñada bajo una arquitectura de **Monolito Modular con Domain-Driven Design (DDD)** en el backend y aplicaciones desacopladas en el frontend.

## Enlaces Públicos del Proyecto

| Recurso | Enlace |
| :--- | :--- |
| **Repositorio GitHub** | [https://github.com/Milisen03Narvaez/Arquitectura-Mentor](https://github.com/Milisen03Narvaez/Arquitectura-Mentor) |
| **Espacio Confluence** | [https://cnff001.atlassian.net/wiki/x/r4CV](https://cnff001.atlassian.net/wiki/x/r4CV) `<!-- [PEGAR_ENLACE_CONFLUENCE] -->` |
| **Prototipo Figma** | [https://www.figma.com/proto/YKdtPGqpgKXsfkJPIsBmYx/Mentor-web?node-id=1-76&p=f&t=1QUl04D1SH3R7RHB-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=11%3A1889](https://www.figma.com/proto/YKdtPGqpgKXsfkJPIsBmYx/Mentor-web?node-id=1-76&p=f&t=1QUl04D1SH3R7RHB-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=11%3A1889) `<!-- [PEGAR_ENLACE_FIGMA] -->` |

---

## Estructura del Monorepo

```text
Arquitectura-Mentor/
├── apps/
│   ├── landing/              # Landing pública (Astro + Tailwind CSS)
│   ├── web/                  # Aplicación web modular por features (React + Vite + TypeScript)
│   └── api/                  # Backend Monolito Modular DDD (Spring Boot 3.4+ · Java 21 · Maven)
├── docs/
│   └── architecture/
│       └── c4-diagrams.md    # Diagramas C4 (Contexto, Contenedores, Capas) y Context Map
└── README.md
```

---

## Arquitectura: Monolito Modular DDD

El backend (`apps/api`) implementa un **Monolito Modular** organizado por **Bounded Contexts** independientes bajo el paquete base `ec.edu.uce.mentor`:

1. **`identity`**: Cuentas institucionales (`Account`), validación exclusiva de dominio `@uce.edu.ec` (`InstitutionalEmail`), verificación obligatoria y rol dual Estudiante/Tutor (`Role`).
2. **`services`**: Catálogo de tutorías (`TutoringService`), tope máximo por hora (`HourlyCap`), modalidades (`ONLINE` / `IN_PERSON`) y disponibilidad sin cruces horarios (`TimeSlot`).
3. **`bookings`**: Ciclo de vida de reservas (`Booking`, `BookingStatus`), confirmación exclusiva del tutor, expiración automática a las 6 horas, cancelación con regla de 24 horas, generación de sala virtual y cierre mediante `CompletionCode`.
4. **`payments`**: Custodia y liberación de pagos sin comisión (`Payment`: `HELD`, `RELEASED`, `REFUNDED`).
5. **`messaging`**: Mensajería directa entre estudiante y tutor vinculada a la reserva (`Message`).
6. **`reviews`**: Reseñas únicas de 1 a 5 estrellas habilitadas únicamente cuando la reserva está `COMPLETED` (`Review`).
7. **`admin`**: Moderación de servicios, gestión de reportes (`Report`) y gobierno del tope tarifario (`HourlyCap`).

### Separación Estricta de Capas

Cada Bounded Context contiene 4 capas explícitas:

- **`domain/`**: **Java 21 puro**, libre de dependencias externas (cero imports de Spring Framework, JPA o Jakarta Persistence). Contiene Agregados, Entidades, Value Objects y `DomainRuleException`.
- **`application/`**: Casos de uso, servicios de aplicación y puertos.
- **`infrastructure/`**: Persistencia, adaptadores externos y configuración de framework.
- **`presentation/`**: Controladores REST y DTOs de entrada/salida.

Los diagramas detallados se encuentran en [docs/architecture/c4-diagrams.md](docs/architecture/c4-diagrams.md).

---

## Comandos de Ejecución

### 1. Backend (`apps/api`) — Pruebas Unitarias Puras

```bash
cd apps/api && mvn test
```

### 2. Aplicación Web (`apps/web`)

```bash
cd apps/web && npm install && npm run dev
```

### 3. Landing Page (`apps/landing`)

```bash
cd apps/landing && npm install && npm run dev
```

---

## Flujo de Trabajo Git

Para mantener la trazabilidad y calidad del código en el monorepo:

1. **Ramas por tarea**: Crear ramas desde `main` siguiendo el patrón `feat/<contexto>-<descripcion>`, `fix/<contexto>-<descripcion>` o `docs/<tema>`.
2. **Conventional Commits**: Todos los commits deben usar prefijos estándar (`feat:`, `fix:`, `docs:`, `test:`, `refactor:`, `chore:`).
3. **Pull Requests con aprobación**: Todo cambio hacia `main` se integra mediante Pull Request con revisión y aprobación de al menos un integrante del equipo y ejecución exitosa de pruebas (`mvn test`).
4. **Protección de `main`**: Se prohíben los push directos sobre la rama principal `main`.

---

## Declaración de Uso de Inteligencia Artificial

En cumplimiento de los principios de transparencia académica y buenas prácticas de ingeniería de software, el equipo declara el uso de herramientas de Inteligencia Artificial como apoyo técnico durante el desarrollo de este repositorio:

- **Alcance del apoyo**: Generación inicial de estructura base (*boilerplate*), soporte en la redacción de pruebas unitarias puras de dominio en JUnit 5 y verificación de trazabilidad entre reglas de negocio (`RN-01` a `RN-25`) y código fuente.
- **Validación humana**: Todas las decisiones arquitectónicas, límites de Bounded Contexts, reglas de negocio del dominio, diagramas C4 y resultados de compilación/pruebas fueron revisados, ajustados y validados íntegramente por el equipo de trabajo:
  - **Milisen Narváez**
  - **Cristopher Alquinga**
  - **Sarith Chamorro**
  - **Kevin Moyon**
