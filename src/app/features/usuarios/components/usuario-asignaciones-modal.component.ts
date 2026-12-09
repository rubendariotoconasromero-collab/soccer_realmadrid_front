import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Output,
  ViewEncapsulation,
  computed,
  effect,
  input,
  signal,
} from '@angular/core';

import { Rol } from '../../../core/models/auth.model';
import { ButtonComponent } from '../../../shared/components/button/button.component';
import { ModalComponent } from '../../../shared/components/modal/modal.component';
import { SelectComponent, SelectOption } from '../../../shared/components/select/select.component';

@Component({
  selector: 'app-usuario-asignaciones-modal',
  standalone: true,
  imports: [ButtonComponent, CommonModule, FormsModule, ModalComponent, SelectComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  template: `
    <app-modal [open]="open()" [title]="'Accesos de ' + usuarioNombre()" icon="admin_panel_settings" size="wide" [busy]="saving()" (closed)="cancelled.emit()">
      <div class="modal-body">
        <app-select
          label="Rol"
          placeholder="Sin rol asignado"
          [options]="roleOptions()"
          [ngModel]="selectedRol()"
          (ngModelChange)="selectedRol.set($event)"
        />
        <p class="form-hint">El usuario recibe todos los permisos del rol seleccionado.</p>
      </div>

      <div class="modal-footer">
        <app-button variant="outline-secondary" [disabled]="saving()" (clicked)="cancelled.emit()">Cancelar</app-button>
        <app-button variant="primary" [loading]="saving()" icon="save" (clicked)="save()">Guardar accesos</app-button>
      </div>
    </app-modal>
  `,
})
export class UsuarioAsignacionesModalComponent {
  open = input(false);
  usuarioNombre = input('');
  roles = input<Rol[]>([]);
  selected = input<number | null>(null);
  saving = input(false);

  @Output() saved = new EventEmitter<number | null>();
  @Output() cancelled = new EventEmitter<void>();

  readonly selectedRol = signal('');

  readonly roleOptions = computed<SelectOption[]>(() =>
    this.roles().map((rol) => ({
      value: String(rol.id),
      label: rol.estado ? rol.nombre : `${rol.nombre} (inactivo)`,
    })),
  );

  constructor() {
    effect(() => {
      if (this.open()) {
        this.selectedRol.set(this.selected() != null ? String(this.selected()) : '');
      }
    });
  }

  save(): void {
    if (this.saving()) return;
    this.saved.emit(this.selectedRol() ? Number(this.selectedRol()) : null);
  }
}
