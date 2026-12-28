import test from 'node:test';
import assert from 'node:assert/strict';
import { TVC_PROJECTS } from '../data/portfolioData';
import {
  filterProjects,
  getCategoryCounts,
  validateContactForm,
  createInquiryTicket
} from './portfolioLogic';

test('getCategoryCounts computes exact project counts across TVC catalog', () => {
  const counts = getCategoryCounts(TVC_PROJECTS);
  assert.equal(counts.all, 7);
  assert.equal(counts['tvc-propios'], 2); // Por el Campo, En el Nombre de la Ley
  assert.equal(counts['pc-consolas'], 3); // Por el Campo, Don't Panik, Froogs
  assert.equal(counts.moviles, 4); // En el Nombre de la Ley, Lola y Choko, Shikita, Barrial F.C.
  assert.equal(counts.educativos, 3); // En el Nombre de la Ley, Lola y Choko, Shikita
});

test('filterProjects filters by category and search query accurately', () => {
  const propios = filterProjects(TVC_PROJECTS, 'tvc-propios', '');
  assert.equal(propios.length, 2);
  assert.equal(propios[0].id, 'por-el-campo');
  assert.equal(propios[1].id, 'en-el-nombre-de-la-ley');

  const steamSearch = filterProjects(TVC_PROJECTS, 'all', 'voxel');
  assert.equal(steamSearch.length, 1);
  assert.equal(steamSearch[0].id, 'dont-panik');

  const combined = filterProjects(TVC_PROJECTS, 'educativos', 'Belgrano');
  assert.equal(combined.length, 1);
  assert.equal(combined[0].id, 'lola-y-choko');
});

test('validateContactForm rejects empty or invalid fields and accepts valid commercial inquiries', () => {
  const emptyResult = validateContactForm({
    fullName: '',
    email: 'invalid-email',
    organization: '',
    projectType: '',
    budgetOrTimeline: '',
    message: 'Hola'
  });

  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.fullName);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.organization);
  assert.ok(emptyResult.errors.projectType);
  assert.ok(emptyResult.errors.message);

  const validResult = validateContactForm({
    fullName: 'María Gómez',
    email: 'mgomez@culturatucuman.gob.ar',
    organization: 'Secretaría de Cultura de Tucumán',
    projectType: 'Videojuego Educativo / Institucional',
    budgetOrTimeline: 'Q2 2026',
    message: 'Buscamos desarrollar una aventura interactiva para escuelas secundarias de la provincia.'
  });

  assert.equal(validResult.valid, true);
  assert.equal(Object.keys(validResult.errors).length, 0);
});

test('createInquiryTicket produces a deterministic ticket code', () => {
  const ticket = createInquiryTicket(
    {
      fullName: 'Juan Pérez',
      email: 'juan@publisher.io',
      organization: 'Indie Publisher Latam',
      projectType: 'Solicitar Demo — Por el Campo',
      budgetOrTimeline: '',
      message: 'Nos gustaría probar la build actual de Por el Campo para PC.'
    },
    1762855249821
  );

  assert.equal(ticket.ticketId, 'TVC-9821');
  assert.equal(ticket.budgetOrTimeline, 'A definir en reunión inicial');
});
