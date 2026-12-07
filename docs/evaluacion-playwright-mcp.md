# Evaluación de Playwright MCP para MiniModa

## Fuente oficial, organización autora, licencia, paquete y versión

- **Repositorio y fuente consultada:** [microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp), en la rama `main`; se consultaron su [README](https://github.com/microsoft/playwright-mcp/blob/main/README.md) y [package.json](https://github.com/microsoft/playwright-mcp/blob/main/package.json).
- **Organización autora:** Microsoft Corporation, según `author` en `package.json`.
- **Licencia:** Apache-2.0, según `package.json`.
- **Paquete:** `@playwright/mcp`.
- **Versión observada:** `0.0.86` en el `package.json` de `main` consultado. Esto identifica la versión declarada en ese archivo; **no afirma que sea la última versión publicada en npm**. La versión publicada vigente en npm: **A VERIFICAR**.

## Requisitos y herramientas que ofrece

El README declara Node.js 20 o posterior y un cliente MCP compatible (menciona, entre otros, VS Code, Cursor y Claude Desktop). El servidor permite que un agente controle un navegador mediante Playwright y snapshots del árbol de accesibilidad. Incluye herramientas para navegar, inspeccionar páginas, interactuar con elementos, gestionar pestañas, capturar imágenes y observar consola/red. Algunas capacidades, como cookies y almacenamiento, requieren habilitar `--caps=storage`; otras son optativas.

El servidor puede usar Chromium, Firefox o WebKit, emular dispositivos y viewport, configurar proxy y conectarse a un navegador existente mediante CDP o la extensión, según configuración y disponibilidad.

## Diferencia entre Playwright MCP y Playwright Test (`npx playwright test`)

Playwright MCP es un **servidor de herramientas para un cliente/agente MCP**: permite exploración e interacción conversacional con un navegador y contexto de sesión persistente. No es por sí mismo el runner que descubre y ejecuta nuestra suite de pruebas.

Playwright Test, ejecutado en este proyecto con `npx playwright test`, es el runner para ejecutar pruebas escritas, aserciones, fixtures y proyectos de forma repetible. **MCP no reemplaza el runner de tests** ni la ejecución de `npx playwright test`; puede complementar exploraciones o ayudar a investigar un flujo.

## Archivos, red y sesiones de navegador

- **Archivos:** por defecto, el acceso a archivos se limita a las raíces del workspace (o al directorio de trabajo si no hay raíces configuradas); la navegación `file://` está bloqueada. `--allow-unrestricted-file-access` habilita acceso fuera de esas raíces y a URLs `file://`. Algunas herramientas pueden leer código desde un archivo relativo a la raíz del workspace y guardar/restaurar estados de almacenamiento en archivos. Por eso, una herramienta con acceso a archivos puede exponer o modificar datos locales accesibles.
- **Red:** el navegador puede realizar solicitudes a sitios y servicios web. El README indica que `--allowed-origins` por defecto permite todos los orígenes; `--blocked-origins` bloquea patrones configurados. Estas listas no constituyen un límite de seguridad y no afectan redirecciones. `--allowed-hosts` restringe los hosts que el servidor sirve; por defecto contempla localhost, loopback y el host indicado por `--host`. No debe asumirse que estas opciones aíslan completamente la navegación del navegador.
- **Perfiles y sesiones:** el perfil persistente es el modo predeterminado descrito. Conserva información de inicio de sesión entre sesiones y se guarda bajo un directorio de datos de usuario; `--user-data-dir` permite cambiar su ubicación. El perfil se deriva del workspace y solo puede usarlo una instancia de navegador a la vez. En modo `--isolated`, el almacenamiento de sesión se pierde al cerrar el navegador, aunque puede inicializarse con `--storage-state`. Ese archivo puede contener cookies y local storage. La extensión puede conectarse a pestañas existentes y aprovechar las sesiones ya iniciadas.
- **Cookies y almacenamiento:** con la capacidad de almacenamiento habilitada se pueden listar, leer, crear, borrar y limpiar cookies, `localStorage` y `sessionStorage`; también guardar o restaurar estado desde archivos. El perfil persistente mantiene datos del navegador entre sesiones.
- **Código inseguro:** `browser_run_code_unsafe` ejecuta JavaScript arbitrario en el proceso del servidor Playwright; el README lo califica como equivalente a ejecución remota de código (RCE). Acepta código como texto o una ruta de archivo relativa al workspace. Habilitarlo amplía mucho el impacto de instrucciones o código no confiables.

## Tres beneficios concretos para el checkout MiniModa

1. Explorar el checkout de la demo con snapshots accesibles y localizar rápidamente controles de carrito, formularios y confirmación sin depender de selectores basados solo en coordenadas.
2. Investigar interactivamente transiciones del flujo (por ejemplo, carrito a datos de envío y luego confirmación) y observar errores de consola o solicitudes de red durante la exploración.
3. Reutilizar una sesión de prueba o estado de almacenamiento para explorar variantes del checkout con rapidez; en modo aislado, iniciar estados controlados mediante un archivo de storage state.

## Tres riesgos concretos y mitigaciones

1. **Persistencia de cookies, sesiones y datos del navegador:** el perfil predeterminado conserva información de inicio de sesión; la extensión también puede reutilizar sesiones existentes. **Mitigación:** usar exclusivamente la demo, cuentas ficticias, un perfil `--isolated` y estado de prueba descartable; no conectar perfiles personales ni cargar cookies reales.
2. **Acceso a archivos y red más amplio de lo esperado:** las herramientas pueden leer/escribir archivos de estado y código dentro del workspace; el navegador puede contactar orígenes externos y las listas de origen no protegen frente a redirecciones. **Mitigación:** mantener el acceso a archivos restringido, no activar `--allow-unrestricted-file-access`, limitar el uso a la demo y restringir destinos según la configuración de red disponible; no tratar las listas de origen como una frontera de seguridad.
3. **Ejecución arbitraria mediante `browser_run_code_unsafe`:** una llamada puede ejecutar JavaScript arbitrario en el proceso del servidor, con impacto equivalente a RCE. **Mitigación:** no habilitar ni invocar esa herramienta para el uso habitual; si una evaluación futura la necesitara, usar un entorno descartable, sin secretos y con acceso de red/archivos limitado. La eficacia del aislamiento concreto: **A VERIFICAR**.

## Decisión final: NO instalar por ahora

Para el objetivo actual —ejecutar y mantener pruebas E2E reproducibles del checkout MiniModa— Playwright Test ya cumple el rol de runner. MCP agrega una interfaz exploratoria útil, pero introduce perfiles con persistencia de sesiones, acceso a cookies y almacenamiento, capacidades de archivos/red y una herramienta de ejecución arbitraria que requerirían configuración y controles adicionales. No se justifica sumar ese riesgo y mantenimiento al proyecto por ahora. Si aparece una necesidad de exploración asistida por agente, conviene reevaluarlo con perfil aislado, datos ficticios y herramientas de mayor riesgo deshabilitadas.

## Fuentes consultadas

- [README oficial de Playwright MCP](https://github.com/microsoft/playwright-mcp/blob/main/README.md)
- [package.json oficial de Playwright MCP](https://github.com/microsoft/playwright-mcp/blob/main/package.json)
