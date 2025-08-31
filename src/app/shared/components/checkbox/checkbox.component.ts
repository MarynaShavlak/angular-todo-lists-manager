import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnInit,
  ElementRef,
  Renderer2,
} from '@angular/core';

@Component({
  selector: 'tl-checkbox',
  templateUrl: './checkbox.component.html',
  styleUrls: ['./checkbox.component.scss'],
})
export class CheckboxComponent implements OnInit {
  @Input() checked = false;
  @Input() color = '#FFC8DD';
  @Input() id = 'cbx-default';
  @Output() checkedChange = new EventEmitter<boolean>();

  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) {}

  ngOnInit() {
    // Устанавливаем цвет динамически через ngStyle / атрибут
    const input = this.el.nativeElement.querySelector('input');
    if (input) {
      this.renderer.setStyle(input, 'borderColor', this.color);
    }
    const path = this.el.nativeElement.querySelector('svg path');
    if (path) {
      this.renderer.setStyle(path, 'stroke', '#fff');
    }
  }

  toggleChecked() {
    this.checked = !this.checked;
    this.checkedChange.emit(this.checked);
  }
}
