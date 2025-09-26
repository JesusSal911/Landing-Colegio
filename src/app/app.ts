import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Slider } from './slider/slider';
import { Nosotros } from './nosotros/nosotros';
import { Servicios } from './servicios/servicios';
import { Banner } from './banner/banner';
import { Footer } from './footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Slider, Nosotros, Servicios, Banner, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Landing');
}
