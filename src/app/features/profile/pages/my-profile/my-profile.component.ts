import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { LucideAngularModule, LoaderCircle, Save } from 'lucide-angular';
import { UserProfileService } from '../../services/user-profile.service';

import { SkillService } from '../../../projects/services/skill.service';
import { TokenStorageService } from '../../../../core/services/token-storage.service';
import { SkillDto } from '../../../projects/models/skill.model';
import { RatingStarsComponent } from '../../../reviews/components/rating-stars/rating-stars.component';
import { FreelancerProfileService } from '../../services/freelancer-profile.service';

interface SkillGroup {
  category: string;
  skills: SkillDto[];
}

@Component({
  selector: 'app-my-profile',
  standalone: true,
  imports: [LucideAngularModule, RatingStarsComponent],
  templateUrl: './my-profile.component.html',
})
export class MyProfileComponent implements OnInit {
  private userProfileService = inject(UserProfileService);
  private freelancerProfileService = inject(FreelancerProfileService);
  private skillService = inject(SkillService);
  private tokenStorage = inject(TokenStorageService);

  readonly LoaderCircle = LoaderCircle;
  readonly Save = Save;

  currentUser = this.tokenStorage.currentUser;
  isFreelancer = computed(() => this.currentUser()?.role === 'FREELANCER');

  loading = signal(true);
  savingIdentity = signal(false);
  savingFreelancer = signal(false);

  firstName = signal('');
  lastName = signal('');

  bio = signal('');
  hourlyRate = signal<number | null>(null);
  availability = signal(true);
  experienceYears = signal<number | null>(null);
  portfolioUrl = signal('');
  location = signal('');
  selectedSkillIds = signal<Set<string>>(new Set());
  avgRating = signal<number | null>(null);
  totalReviews = signal(0);

  skills = signal<SkillDto[]>([]);
  skillGroups = computed<SkillGroup[]>(() => {
    const groups = new Map<string, SkillDto[]>();
    for (const skill of this.skills()) {
      const category = skill.category ?? 'Autre';
      if (!groups.has(category)) groups.set(category, []);
      groups.get(category)!.push(skill);
    }
    return Array.from(groups.entries()).map(([category, skills]) => ({ category, skills }));
  });

  ngOnInit(): void {
    this.userProfileService.getMe().subscribe((user) => {
      this.firstName.set(user.firstName);
      this.lastName.set(user.lastName);
    });

    if (this.isFreelancer()) {
      this.skillService.getAll().subscribe((skills) => this.skills.set(skills));

      this.freelancerProfileService.getMyProfile().subscribe({
        next: (profile) => {
          this.bio.set(profile.bio ?? '');
          this.hourlyRate.set(profile.hourlyRate);
          this.availability.set(profile.availability);
          this.experienceYears.set(profile.experienceYears);
          this.portfolioUrl.set(profile.portfolioUrl ?? '');
          this.location.set(profile.location ?? '');
          this.selectedSkillIds.set(new Set(profile.skills.map((s) => s.id)));
          this.avgRating.set(profile.avgRating);
          this.totalReviews.set(profile.totalReviews);
          this.loading.set(false);
        },
        error: () => this.loading.set(false),
      });
    } else {
      this.loading.set(false);
    }
  }

  onFirstNameInput(event: Event): void {
    this.firstName.set((event.target as HTMLInputElement).value);
  }

  onLastNameInput(event: Event): void {
    this.lastName.set((event.target as HTMLInputElement).value);
  }

  onBioInput(event: Event): void {
    this.bio.set((event.target as HTMLTextAreaElement).value);
  }

  onHourlyRateInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.hourlyRate.set(value ? Number(value) : null);
  }

  onExperienceYearsInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.experienceYears.set(value ? Number(value) : null);
  }

  onPortfolioUrlInput(event: Event): void {
    this.portfolioUrl.set((event.target as HTMLInputElement).value);
  }

  onLocationInput(event: Event): void {
    this.location.set((event.target as HTMLInputElement).value);
  }

  toggleAvailability(): void {
    this.availability.update((v) => !v);
  }

  toggleSkill(skillId: string): void {
    this.selectedSkillIds.update((set) => {
      const next = new Set(set);
      if (next.has(skillId)) next.delete(skillId);
      else next.add(skillId);
      return next;
    });
  }

  isSkillSelected(skillId: string): boolean {
    return this.selectedSkillIds().has(skillId);
  }

  saveIdentity(event: Event): void {
    event.preventDefault();
    if (this.savingIdentity()) return;
    this.savingIdentity.set(true);

    this.userProfileService.updateMe({
      firstName: this.firstName().trim(),
      lastName: this.lastName().trim(),
    }).subscribe({
      next: () => this.savingIdentity.set(false),
      error: () => this.savingIdentity.set(false),
    });
  }

  saveFreelancerProfile(event: Event): void {
    event.preventDefault();
    if (this.savingFreelancer()) return;
    this.savingFreelancer.set(true);

    this.freelancerProfileService.updateMyProfile({
      bio: this.bio().trim() || undefined,
      hourlyRate: this.hourlyRate(),
      availability: this.availability(),
      experienceYears: this.experienceYears(),
      portfolioUrl: this.portfolioUrl().trim() || undefined,
      location: this.location().trim() || undefined,
      skillIds: Array.from(this.selectedSkillIds()),
    }).subscribe({
      next: () => this.savingFreelancer.set(false),
      error: (_err: HttpErrorResponse) => this.savingFreelancer.set(false),
    });
  }
}