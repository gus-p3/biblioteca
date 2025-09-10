import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Navbar } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';
import { PrincipalPage } from './components/principal-page/principal-page';
import { InfoHackers } from './components/info-hackers/info-hackers';

@NgModule({
  declarations: [
    App,
    Navbar,
    Footer,
    PrincipalPage,
    InfoHackers
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
