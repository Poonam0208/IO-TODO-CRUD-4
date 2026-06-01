import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../../models/todo';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetComfirmComponent } from '../get-comfirm/get-comfirm.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

  @Input() getTodo !: Array<Itodo>
  @Output() emitRemoveId : EventEmitter<string> = new EventEmitter<string>()
  @Output() emitEditTodo : EventEmitter<Itodo> = new EventEmitter<Itodo>()
  constructor(
    private _dialog : MatDialog
  ) { }

  ngOnInit(): void {
  }

  TrackByTodoId(index : number, Todo : Itodo){
    return Todo.todoId
  }

  onTodoRemove(RemoveId : string){
    // this.emitRemoveId.emit(RemoveId)

    let config = new MatDialogConfig()
    config.width= '400px';
    config.disableClose = true,
    config.data = `Are you Sure? You want to remove TodoItem with Id ${RemoveId}`

  let MatDialogRef =  this._dialog.open(GetComfirmComponent, config)
   
  MatDialogRef.afterClosed()
       .subscribe((getconfirm : boolean)=>{
            if(getconfirm === true){
              this.emitRemoveId.emit(RemoveId)
            }
       })
  }

  onEditTodo(EditTodo : Itodo){
       this.emitEditTodo.emit(EditTodo)
  }
}
