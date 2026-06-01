import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-get-comfirm',
  templateUrl: './get-comfirm.component.html',
  styleUrls: ['./get-comfirm.component.scss']
})
export class GetComfirmComponent implements OnInit {

  getmsg !: string
  constructor(
    private _DialogRef : MatDialogRef<GetComfirmComponent>,

    @Inject(MAT_DIALOG_DATA)msg :string
  ) {
    this.getmsg = msg
   }

  ngOnInit(): void {
  }

  onClose(flag : boolean){
    this._DialogRef.close(flag)
  }
}
