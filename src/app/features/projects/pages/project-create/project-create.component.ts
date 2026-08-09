import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { LucideAngularModule, LoaderCircle, X } from 'lucide-angular';
import { ProjectService } from '../../services/project.service';
import { SkillService } from '../../services/skill.service';
import { SkillDto } from '../../models/skill.model';
import { ToastService } from '../../../../core/services/toast.service';

interface SkillGroup {
  category: string;
  skills: SkillDto[];
}

@Component({
  selector: 'app-project-create',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './project-create.component.html',
})
export class ProjectCreateComponent implements OnInit {
  private projectService = inject(ProjectService);
  private skillService = inject(SkillService);
  private toast = inject(ToastService);
  private router = inject(Router);

  readonly LoaderCircle = LoaderCircle;
  readonly X = X;

  title = signal('');
  description = signal('');
  budgetMin = signal<number | null>(null);
  budgetMax = signal<number | null>(null);
  deadline = signal<string | null>(null);
  selectedSkillIds = signal<Set<string>>(new Set());

  skills = signal<SkillDto[]>([]);
  loadingSkills = signal(true);
  submitting = signal(false);

  skillGroups = computed<SkillGroup[]>(() => {
    const groups = new Map<string, SkillDto[]>();
    for (const skill of this.skills()) {
      const category = skill.category ?? 'Autre';
      if (!groups.has(category)) groups.set(category, []);
      groups.get(category)!.push(skill);
    }
    return Array.from(groups.entries()).map(([category, skills]) => ({ category, skills }));
  });

  isValid = computed(() => this.title().trim().length > 0 && this.description().trim().length > 0);

  ngOnInit(): void {
    this.skillService.getAll().subscribe({
      next: (skills) => {
        this.skills.set(skills);
        this.loadingSkills.set(false);
      },
      error: () => {
        this.loadingSkills.set(false);
      },
    });
  }

  onTitleInput(event: Event): void {
    this.title.set((event.target as HTMLInputElement).value);
  }

  onDescriptionInput(event: Event): void {
    this.description.set((event.target as HTMLTextAreaElement).value);
  }

  onBudgetMinInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.budgetMin.set(value ? Number(value) : null);
  }

  onBudgetMaxInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.budgetMax.set(value ? Number(value) : null);
  }

  onDeadlineInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.deadline.set(value || null);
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

  onSubmit(event: Event): void {
    event.preventDefault();
    if (!this.isValid() || this.submitting()) return;
    this.submitting.set(true);

    this.projectService.create({
      title: this.title().trim(),
      description: this.description().trim(),
      budgetMin: this.budgetMin(),
      budgetMax: this.budgetMax(),
      deadline: this.deadline(),
      skillIds: Array.from(this.selectedSkillIds()),
    }).subscribe({
      next: (project) => {
        this.toast.success('Projet créé avec succès');
        this.router.navigate(['/projects', project.id]);
      },
      error: (_err: HttpErrorResponse) => {
        this.submitting.set(false);
        // Le toast d'erreur (VAL_001, etc.) est déjà géré globalement par error.interceptor.ts
      },
    });
  }
}