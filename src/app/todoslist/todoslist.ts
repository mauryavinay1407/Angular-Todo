import { Component, EventEmitter, Input, Output} from '@angular/core';

@Component({
  selector: 'app-todoslist',
  imports: [],
  templateUrl: './todoslist.html',
  styleUrl: './todoslist.css'
})
export class Todoslist {
  @Input() id!: number;        
  @Input() task!: string;        
  @Input() description!: string; 

  @Output() delete = new EventEmitter<number>();
  handleDelete(){
    this.delete.emit(this.id);
  }

}
