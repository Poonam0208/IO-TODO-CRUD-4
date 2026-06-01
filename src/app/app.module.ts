import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TodoDashboardComponent } from './shared/component/todo-dashboard/todo-dashboard.component';
import { TodoFormComponent } from './shared/component/todo-form/todo-form.component';
import { TodoListComponent } from './shared/component/todo-list/todo-list.component';
import { GetComfirmComponent } from './shared/component/get-comfirm/get-comfirm.component';
import { MatMaterial } from './shared/material/material.module';

@NgModule({
  declarations: [
    AppComponent,
    TodoDashboardComponent,
    TodoFormComponent,
    TodoListComponent,
    GetComfirmComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
   MatMaterial
],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
