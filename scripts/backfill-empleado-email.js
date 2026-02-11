const connectDB = require('../src/database');
const Empleado = require('../src/models/Empleado');

const toSlug = (value) => {
  const normalized = value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '.')
    .replace(/\.+/g, '.')
    .replace(/^\.|\.$/g, '');

  return normalized || 'empleado';
};

const buildEmail = (nombre, id) => {
  const base = toSlug(nombre || '');
  const suffix = String(id || '').slice(-4) || '0000';
  return `${base}.${suffix}@hotmail.com`;
};

const run = async () => {
  await connectDB();

  const filter = {
    $or: [{ email: { $exists: false } }, { email: '' }, { email: null }],
  };

  const empleados = await Empleado.find(filter);
  if (!empleados.length) {
    console.log('No hay empleados sin correo.');
    process.exit(0);
  }

  let updated = 0;
  for (const empleado of empleados) {
    const email = buildEmail(empleado.nombre, empleado._id);
    empleado.email = email;
    await empleado.save();
    updated += 1;
  }

  console.log(`Correos asignados: ${updated}`);
  process.exit(0);
};

run().catch((error) => {
  console.error('Error al asignar correos:', error.message);
  process.exit(1);
});
