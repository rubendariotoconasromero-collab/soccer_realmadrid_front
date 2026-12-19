import { TestBed } from '@angular/core/testing';
import { UsuarioModalComponent } from './usuario-modal.component';
import { UsuarioAsignacionesModalComponent } from './usuario-asignaciones-modal.component';

describe('User forms using shared components', () => {
  it('validates creation and keeps the API payload unchanged', async () => {
    const fixture = TestBed.createComponent(UsuarioModalComponent);
    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();
    await fixture.whenStable();
    const component = fixture.componentInstance;
    const saved = spyOn(component.saved, 'emit');
    component.submit();
    expect(saved).not.toHaveBeenCalled();
    component.form.patchValue({ nombre: 'Ana', correo: 'ana@example.test', password: 'Testing123', sucursal_id: '2' });
    component.submit();
    expect(saved).toHaveBeenCalledWith({ nombre: 'Ana', correo: 'ana@example.test', password: 'Testing123', sucursal_id: 2 });
    fixture.componentRef.setInput('saving', true);
    fixture.detectChanges();
    component.submit();
    expect(saved).toHaveBeenCalledTimes(1);
  });

  it('does not send an empty password when editing', async () => {
    const fixture = TestBed.createComponent(UsuarioModalComponent);
    fixture.componentRef.setInput('editing', true);
    fixture.componentRef.setInput('data', { nombre: 'Ana', correo: 'ana@example.test', sucursal_id: null, estado: false });
    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();
    await fixture.whenStable();
    const saved = spyOn(fixture.componentInstance.saved, 'emit');
    fixture.componentInstance.submit();
    expect(saved).toHaveBeenCalledWith({ nombre: 'Ana', correo: 'ana@example.test', sucursal_id: null, estado: false });
  });

  it('selects and clears the single role of the user', async () => {
    const fixture = TestBed.createComponent(UsuarioAsignacionesModalComponent);
    const rol = { id: 7, nombre: 'Editor', estado: true, permisos: [] };
    fixture.componentRef.setInput('roles', [rol]);
    fixture.componentRef.setInput('selected', 7);
    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();
    await fixture.whenStable();
    const component = fixture.componentInstance;
    const saved = spyOn(component.saved, 'emit');
    expect(component.selectedRol()).toBe('7');
    component.save();
    expect(saved).toHaveBeenCalledWith(7);
    component.selectedRol.set('');
    component.save();
    expect(saved).toHaveBeenCalledWith(null);
  });
});
