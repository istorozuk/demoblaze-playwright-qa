# E2E Demoblaze

Este repositorio fue creado para automatizar un flujo de pruebas E2E utilizando Playwright en la página de pruebas Demoblaze

## ⚙️ Configuración y tecnologías

- **Lenguaje:** TypeScript
- **Framework:** Playwright + playwright-bdd
- **Ejecución BDD:** Features en Gherkin, Steps en TypeScript
- **Patrón:** Page Object Model (POM)
---

## 📁 Estructura del proyecto

```
src/
  fixtures/           # Fixtures personalizados para los tests
  pages/              # Page Objects (POM) de la aplicación
  tests/
    features/         # Archivos .feature en Gherkin (escenarios BDD)
    steps/            # Definiciones de steps en TypeScript
```

---

## 🚀 Instalación

1. Clona el repositorio:
   ```bash
   git clone https://github.com/user/proyecto.git
   cd proyecto
   ```

2. Instala las dependencias:
   ```bash
   npm ci
   ```

3. (Opcional) Configura variables de entorno en `.env` si tu proyecto lo requiere.

---

## 🧪 ¿Cómo ejecutar las pruebas?

- **Ejecución estándar:**
  ```bash
  npm test
  ```


- **Ejecución con UI de Playwright:**
  ```bash
  npm run test:ui
  ```

## 🧩 ¿Cómo funciona?

- **Fixtures:** Permiten inyectar páginas y helpers en los steps, facilitando la reutilización y el mantenimiento.
- **Pages:** Cada página relevante de la app tiene su propio Page Object, encapsulando selectores y acciones.
- **Features y Steps:** Los escenarios se escriben en Gherkin y se implementan en TypeScript, siguiendo buenas prácticas BDD.

---

## 🚀 Futuras mejoras

- **Reports:** Agregar un reporte utilizando HTML Cucumber Report 

---

## Autor
- Irina Storozuk

