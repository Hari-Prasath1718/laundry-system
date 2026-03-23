import { Component } from '@angular/core';
import { User } from '../../service/api/user';
import { DatePipe } from '@angular/common';
import * as XLSX from 'xlsx'
@Component({
  selector: 'app-customerhistory',
  standalone: false,
  templateUrl: './customerhistory.html',
  styleUrl: './customerhistory.css'
})
export class Customerhistory {
   filename: any = "Customer-history.xlsx";
    export () {
    let data = document.getElementById("record");
    const ws: XLSX.WorkSheet = XLSX.utils.table_to_sheet(data);
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet 1');
    XLSX.writeFile(wb, this.filename);
  }
}
