import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../models/todo';
import { MatSanackBarServices } from '../../services/snackBar.services';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {

  TodoArr : Array<Itodo>  = [
    {
      todoItem: 'HTML',
      todoId: '123',
      isComplted: true
    },

    {
      todoItem: 'TypeScript',
      todoId: '124',
      isComplted: false
    },

    {
      todoItem: 'JavaScript',
      todoId: '125',
      isComplted: true
    }
  ]

  getEditOBJ !: Itodo

  constructor(
    private _snackBar : MatSanackBarServices
  ) { }

  ngOnInit(): void {
  }

  getNewTodo(todo : Itodo){
      this.TodoArr.push(todo);

    this._snackBar.OpenSnackBar(`The Todo Item With Id ${todo.todoId} is Addedd Successfully !!!`)

  }

  getRemoveTodo(RemoveId : string){
    let GET_INDEX = this.TodoArr.findIndex(t => t.todoId === RemoveId)
    let RemoveItem = this.TodoArr.splice(GET_INDEX,1)

    this._snackBar.OpenSnackBar(`The Todo Item with Id ${RemoveItem[0].todoId} is Removed successfully !!!`)
  }

  getEditTodo(todo : Itodo){
    this.getEditOBJ = todo
  }

  getUpdateTodo(UpdateTodo : Itodo){
    let GET_INDEX = this.TodoArr.findIndex(t => t.todoId === UpdateTodo.todoId)
    this.TodoArr[GET_INDEX] = UpdateTodo

    this._snackBar.OpenSnackBar(`The Todo With Id ${UpdateTodo.todoId} is Updated Successfully !!!`)
  }
}
