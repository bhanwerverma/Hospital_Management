import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthServiceService } from '../../auth/auth-service.service';
import { map } from 'rxjs';

export const superAdminGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthServiceService);
  const router = inject(Router);
  const RequiredRole = route.data['role'];

  return auth.CheckSession().pipe(
    map(res => {
      
      if(res.isLoggedIn && res.role === RequiredRole){
        return true;
      }
      alert("Login First!");
      router.navigate(['auth']);
      return false;
    })
  );
};
