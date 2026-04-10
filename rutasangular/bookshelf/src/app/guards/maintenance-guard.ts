import { inject } from '@angular/core';
import { CanActivateChildFn, Router } from '@angular/router';
import { ConfigService } from '../services/config.service';

export const maintenanceGuard: CanActivateChildFn = (childRoute, state) => {
  const configService = inject(ConfigService);
  const router = inject(Router);

  if (!configService.isInMaintenance()) {
    return true;
  }

  return router.createUrlTree(['/mantenimiento']);
};
