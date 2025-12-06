import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';
import { environment } from './environments/environment';
import { appConfig } from './app/app.config';

bootstrapApplication(AppComponent, {
	providers: [
		// include app-level providers (routing, zone change detection, etc.)
		...appConfig.providers,
		provideFirebaseApp(() => initializeApp(environment.firebase)),
		provideFirestore(() => getFirestore())
	]
}).catch(err => console.error(err));