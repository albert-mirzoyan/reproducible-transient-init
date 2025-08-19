## Bug Report: Unexpected Service Lifecycle Behavior in NestJS

Incorrect lifecycle behavior of `@Injectable({ scope: Scope.TRANSIENT })` services when injected into controllers with different scopes.

### 1. Setup

The following files are present in `src/`:

- `app.controller.ts`
- `app.service.ts`
- `transient.service.ts`
- `request.service.ts`

### 2. Behavior with Singleton Controller (Expected)

Controllers in NestJS are singletons by default.

**Steps to Reproduce:**
1. Ensure `AppController` is not decorated with any scope and does **not** inject `RequestService`.
2. Inject `TransientService` into the controller's constructor.
3. Start the application.

**Observed Logs:**
```
...
VERBOSE [TransientService] TransientService.constructor() is called
...
VERBOSE [TransientService] TransientService.onModuleInit() is called
...
```

This is the expected behavior: the constructor is called before `onModuleInit()`.

---

### 3. Behavior with Request-Scoped Controller (Unexpected)

A controller becomes request-scoped either by:
- Decorating it with `@Controller({ scope: Scope.REQUEST })`, or
- Injecting a request-scoped provider (such as `RequestService`) into its constructor.

**Steps to Reproduce:**
1. Uncomment the injection of `RequestService` in the controller's constructor:
   ```typescript
   //private readonly requestService: RequestService
   ```
2. (Optional) Decorate the controller with `@Controller({ scope: Scope.REQUEST })`
3. Restart the application.

**Observed Logs on Application Start:**
```
...
TransientService.onModuleInit() is called but constructor was not called
...
```

### 4. Expected behaviour ###
The hook `TransientService.onModuleInit()` should **not** be called if the instance is not constructed, and when it is constructed in request scope, the hook will not be called anyway.