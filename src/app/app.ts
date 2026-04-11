import { Component, signal, HostListener, AfterViewInit, PLATFORM_ID, inject, afterNextRender } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { StaggerTestimonialsComponent } from './components/stagger-testimonials/stagger-testimonials.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StaggerTestimonialsComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements AfterViewInit {
  private platformId = inject(PLATFORM_ID);
  
  faqs = [
    { 
      q: 'What is Braand School?', 
      a: 'Braand School is an institute located in Siliguri. We specialize in teaching marketing, branding, and business courses tailored for individuals in North Bengal. Our focus is to provide affordable education with practical experiences.' 
    },
    { 
      q: 'What are the advantages?', 
      a: 'Our classrooms are focused environments designed for optimal learning. We maintain smaller class sizes to ensure personalized support. Additionally, our courses are next-generation and updated to align with the latest industry trends.' 
    },
    { 
      q: 'Is it going to help me secure a job?', 
      a: 'Absolutely! Attending Braand School and building your brand portfolio during your studies significantly enhances your employability. Potential employers value the practical experiences gained here, giving you a competitive edge.' 
    },
    { 
      q: 'Can I start my own business after course?', 
      a: 'Yes, definitely! You can even start working on your business right away from the classroom. Our programs equip students with the knowledge and skills necessary to start their own business ventures.' 
    },
    { 
      q: 'How long are the courses?', 
      a: 'The course durations vary, but most of our programs are designed to be completed within a short timeframe of 3 to 6 months. We prioritize efficient and focused learning that fits into busy schedules.' 
    },
    { 
      q: 'What are the course fees?', 
      a: 'At Braand School, we offer affordable courses starting from 24,999/- to 44,999/- INR. We believe in making quality education accessible without financial constraints.' 
    }
  ];

  openFaqIndex = signal<number | null>(null);
  isScrolled = false;

  constructor() {
    afterNextRender(() => {
      this.onWindowScroll();
      
      const onMouseMove = (e: MouseEvent) => {
        // Update Cursor Follower
        const follower = document.getElementById('cursorFollower');
        if (follower) {
          follower.style.left = e.clientX + 'px';
          follower.style.top = e.clientY + 'px';
        }

        // Update Global CSS variables for Parallax
        const xPct = (e.clientX / window.innerWidth - 0.5) * 2; // -1 to 1
        const yPct = (e.clientY / window.innerHeight - 0.5) * 2; // -1 to 1
        document.documentElement.style.setProperty('--mouse-x', xPct.toString());
        document.documentElement.style.setProperty('--mouse-y', yPct.toString());
      };

      document.addEventListener('mousemove', onMouseMove);

      // --- NEON PARTICLE ENGINE ---
      const canvas = document.getElementById('particleCanvas') as HTMLCanvasElement;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      let particles: any[] = [];
      const resize = () => {
        const parent = canvas.parentElement;
        if (parent) {
          canvas.width = parent.clientWidth;
          canvas.height = parent.clientHeight;
        }
      };
      window.addEventListener('resize', resize);
      resize();

      class Particle {
        x: number = 0;
        y: number = 0;
        size: number = 0;
        speed: number = 0;
        opacity: number = 0;

        constructor() {
          this.reset();
        }

        reset() {
          this.x = Math.random() * canvas.width;
          this.y = canvas.height + Math.random() * 100;
          this.size = Math.random() * 2 + 1;
          this.speed = Math.random() * 0.5 + 0.2;
          this.opacity = Math.random() * 0.5 + 0.1;
        }

        update() {
          this.y -= this.speed;
          if (this.y < -10) this.reset();
        }

        draw() {
          if (!ctx) return;
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(184, 246, 0, ${this.opacity})`;
          ctx.shadowBlur = 10;
          ctx.shadowColor = '#B8F600';
          ctx.fill();
        }
      }

      for (let i = 0; i < 40; i++) {
        particles.push(new Particle());
      }

      const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
          p.update();
          p.draw();
        });
        requestAnimationFrame(animate);
      };
      animate();
    });
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    if (!isPlatformBrowser(this.platformId)) return;

    const offset = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    this.isScrolled = offset > 50;
    const nav = document.getElementById('navbar');
    if (nav) {
      if (this.isScrolled) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    }
    
    // Reveal animation check
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(el => {
      const windowHeight = window.innerHeight;
      const revealTop = el.getBoundingClientRect().top;
      const revealPoint = 150;
      if (revealTop < windowHeight - revealPoint) {
        el.classList.add('active');
      }
    });
  }

  ngAfterViewInit() {
    // Scroll handling is now also in afterNextRender
  }

  toggleFaq(index: number) {
    this.openFaqIndex.update(i => i === index ? null : index);
  }
}
