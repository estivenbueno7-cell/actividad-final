import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ConfigService {
  isInMaintenance = signal(false);

  enableMaintenance() {
    this.isInMaintenance.set(true);
  }

  disableMaintenance() {
    this.isInMaintenance.set(false);
  }
}
