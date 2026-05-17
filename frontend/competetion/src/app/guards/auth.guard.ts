// import { inject } from '@angular/core';
// import { CanActivateFn, Router } from '@angular/router';

// export const authGuard: CanActivateFn = (route, state) => {

//   // In Angular 15+ we cannot use constructors here so, use this

//   const router = inject(Router);
//   const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

//   if(!isLoggedIn){
//     window.alert('Please login to access this page')
//     router.navigate(['/login']);
//     return false
//   }
//   return true;
// };





import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);

  // Safe browser check
  if (typeof window !== 'undefined') {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

    if (!isLoggedIn) {
      window.alert('Please login to access this page');
      router.navigate(['/login']);
      return false;
    }

    return true;
  }

  // If not in browser, block access to avoid SSR crashes
  return false;
};
