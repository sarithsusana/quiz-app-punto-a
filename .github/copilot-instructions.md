# Instrucciones para agentes de IA en este proyecto Angular

Este proyecto es una aplicación Angular (standalone components) con rutas protegidas y lógica de autenticación local. Sigue estas pautas para contribuir de forma efectiva:

## Arquitectura y Estructura
- El código fuente está en `src/app/` y se organiza por componentes (`components/`), servicios (`services/`), y guards (`guards/`).
- Los componentes principales son `login` y `profile`, cargados dinámicamente en las rutas (`app.routes.ts`).
- La autenticación se gestiona localmente en `AuthService` (`services/auth.ts`), usando `localStorage` para tokens y datos de usuario.
- El guard `AuthGuard` protege rutas privadas y redirige a `/login` si el usuario no está autenticado.
- El archivo `app.config.ts` configura los proveedores globales (router, http).

## Flujos de desarrollo
- **Servidor de desarrollo:**
  ```bash
  npm start
  # o
  ng serve
  ```
  Accede a la app en `http://localhost:4200/`.
- **Build de producción:**
  ```bash
  npm run build
  # o
  ng build
  ```
- **Tests unitarios:**
  ```bash
  npm test
  # o
  ng test
  ```
- **Debug:** Usa las configuraciones en `.vscode/launch.json` para lanzar y depurar con Chrome.

## Convenciones y patrones
- Los componentes usan la propiedad `standalone: true` y se importan dinámicamente en las rutas.
- Los estilos globales están en `src/styles.css`; los estilos de cada componente en su propio archivo `.css`.
- Los servicios usan `providedIn: 'root'` y se inyectan por constructor.
- Los datos de usuario y credenciales de prueba están hardcodeados en `AuthService`.
- El manejo de errores y estados de carga se realiza con variables como `isLoading` y `errorMessage` en los componentes.
- El login y profile muestran ejemplos de uso de Bootstrap para UI.

## Ejemplos clave
- **Protección de rutas:**
  ```ts
  canActivate(): Observable<boolean> {
    return this.authService.isLoggedIn().pipe(
      map(isAuthenticated => {
        if (!isAuthenticated) {
          this.router.navigate(['/login']);
          return false;
        }
        return true;
      })
    );
  }
  ```
- **Autenticación y datos:**
  ```ts
  this.authService.login(username, password).subscribe({ ... })
  this.authService.getPersonalInfo().subscribe({ ... })
  ```

## Dependencias e integración
- Usa Angular 20+, Bootstrap 5 y RxJS.
- No hay integración con backend real; toda la lógica es local.

## Recomendaciones para agentes
- Mantén la estructura modular y los patrones de inyección de dependencias.
- Respeta los nombres y rutas de archivos existentes.
- Si agregas componentes, usa el esquema standalone y actualiza las rutas en `app.routes.ts`.
- Si modificas la autenticación, actualiza también el guard y los métodos en `AuthService`.

¿Falta alguna convención o flujo importante? Indica detalles para mejorar estas instrucciones.
