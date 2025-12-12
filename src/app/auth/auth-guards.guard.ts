import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthServiceService } from './auth-service.service';
import { map } from 'rxjs';

export const authGuardsGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthServiceService);
  const router = inject(Router);
  const RequiredRole = route.data['role'];

  return auth.CheckSession().pipe(
    map(res => {
      if (!res.isLoggedIn) {
        return true
      };
      const redirectPath = `${res.role.replace(' ', '_')}`;
      router.navigate([redirectPath]);
      return false;
    })
  );
};

