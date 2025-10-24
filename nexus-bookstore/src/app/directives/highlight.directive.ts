import { Directive, ElementRef, HostListener, Input } from "@angular/core";

@Directive({
  selector: "[appHighlight]",
})
export class HighlightDirective {
  @Input("appHighlight") color: string = "yellow";

  constructor(private el: ElementRef) {}

  @HostListener("mouseenter") onMouseEnter() {
    this.setBackground(this.color);
  }

  @HostListener("mouseleave") onMouseLeave() {
    this.setBackground(null);
  }

  private setBackground(color: string | null) {
    this.el.nativeElement.style.backgroundColor = color || "";
  }
}
