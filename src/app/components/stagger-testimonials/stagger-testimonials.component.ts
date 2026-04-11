import { Component, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Testimonial {
  tempId: number;
  testimonial: string;
  by: string;
  label: string;
  imgSrc: string;
}

@Component({
  selector: 'app-stagger-testimonials',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stagger-testimonials.component.html',
  styleUrls: ['./stagger-testimonials.component.css']
})
export class StaggerTestimonialsComponent implements OnInit {

  Math = Math;
  cardSizeWidth = 400;
  cardSizeHeight = 500;

  testimonials: Testimonial[] = [
    {
      tempId: 1,
      testimonial: "Braand School is excellent! The teachers are experts in their subjects, and there are no extra fees. The faculty is approachable.",
      by: "Ayushi",
      label: "Marketing & Design",
      imgSrc: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ayushi"
    },
    {
      tempId: 2,
      testimonial: "I had an enriching experience as an intern. The institute has undoubtedly enhanced my confidence and readiness for a career.",
      by: "Sayed",
      label: "Intern / Digital Marketing",
      imgSrc: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sayed"
    },
    {
      tempId: 3,
      testimonial: "Best digital marketing institute in Siliguri. The class culture here is so unique. I would totally recommend Braand school.",
      by: "Nashreen Khatoon",
      label: "Digital Marketing",
      imgSrc: "https://api.dicebear.com/7.x/avataaars/svg?seed=Nashreen"
    },
    {
      tempId: 4,
      testimonial: "Braand School is really good for computer courses. Teachers are very approachable and teach everything from scratch.",
      by: "Tapas Paul",
      label: "Computer Course",
      imgSrc: "https://api.dicebear.com/7.x/avataaars/svg?seed=Tapas"
    },
    {
      tempId: 5,
      testimonial: "Excellent team. The working environment is very positive and transparent. The teachers are very knowledgeable and helpful.",
      by: "Aman",
      label: "Digital Marketing",
      imgSrc: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aman"
    },
    {
      tempId: 6,
      testimonial: "The best place to learn graphic design and digital marketing in the city. The instructors are professional and explain concepts clearly.",
      by: "Priyanka Roy",
      label: "Graphic Design",
      imgSrc: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priyanka"
    }
  ];

  ngOnInit() {
    this.updateSize();
  }

  @HostListener('window:resize')
  updateSize() {
    if (typeof window === 'undefined') return;
    
    if (window.innerWidth > 1024) {
      this.cardSizeWidth = 450;
      this.cardSizeHeight = 550;
    } else if (window.innerWidth > 640) {
      this.cardSizeWidth = 350;
      this.cardSizeHeight = 450;
    } else {
      this.cardSizeWidth = 280;
      this.cardSizeHeight = 380;
    }
  }

  handleMove(steps: number) {
    const newList = [...this.testimonials];

    if (steps > 0) {
      for (let i = 0; i < steps; i++) {
        const item = newList.shift();
        if (item) newList.push({ ...item, tempId: Math.random() });
      }
    } else {
      for (let i = 0; i < Math.abs(steps); i++) {
        const item = newList.pop();
        if (item) newList.unshift({ ...item, tempId: Math.random() });
      }
    }

    this.testimonials = newList;
  }

  getPosition(index: number): number {
    return index - Math.floor(this.testimonials.length / 2);
  }
}
