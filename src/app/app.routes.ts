import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListaProductosComponent } from './pages/lista-productos/lista-productos.component';
import { ProductoDetalleComponent } from './pages/detalle-productos/detalle-productos.component';
import { ServiciosComponent } from './pages/servicios/servicios.component'; // <-- Importar el nuevo componente

export const routes: Routes = [
  {
    path: '',
    component: ListaProductosComponent
  },
  {
    path: 'productos/:id',
    component: ProductoDetalleComponent
  },
  {
    path: 'servicios',
    component: ServiciosComponent // <-- Añadir la nueva ruta
  },
  {
    path: '**',
    redirectTo: ''
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }