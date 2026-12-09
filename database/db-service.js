// db-service.js
// This file uses the Supabase client and provides helper functions
// to normalize data and insert it into your Supabase database.

import supabase from './supabase-client.js';

/**
 * Normalize raw input object to a clean record.
 * Adjust the field mappings to match your Supabase table schema.
 */
function normalizeRecord(raw) {
  return {
    name: raw.name ?? raw.fullName ?? null,
    email: raw.email ?? null,
    phone: raw.phone ?? raw.mobile ?? null,
    message: raw.message ?? raw.note ?? null,
    created_at: new Date().toISOString(),
    ...raw.extraFields,
  };
}

/**
 * Insert a record into the specified Supabase table.
 * @param {string} table - The table name in Supabase.
 * @param {Object} rawData - Raw data object to send.
 */
export async function publishToDatabase(table, rawData) {
  const record = normalizeRecord(rawData);

  const { data, error } = await supabase.from(table).insert([record]);

  if (error) {
    console.error('Supabase insert error:', error);
    return { success: false, error };
  }

  return { success: true, data };
}

/**
 * Example helper for a specific table.
 * Change 'contacts' to your actual table name.
 */
export async function saveContact(rawData) {
  return publishToDatabase('contacts', rawData);
}

export async function fetchUserProjects(uid) {
  if (!uid) {
    return { success: false, data: [], error: new Error('Missing uid') };
  }

  const { data, error } = await supabase.from('user_projects').select('*').eq('uid', uid).order('created_at', { ascending: false });
  if (error) {
    console.error('Supabase fetch user projects error:', error);
    return { success: false, data: [], error };
  }

  return { success: true, data };
}

export async function saveUserProjects(uid, projectItems, email) {
  if (!uid || typeof email !== 'string' || !email.trim()) {
    return { success: false, error: new Error('Missing uid or email') };
  }

  const normalizedEmail = email.trim();

  const records = (Array.isArray(projectItems) ? projectItems : []).map((project) => {
    const projectId = project.id ? String(project.id) : String(Date.now());
    return {
      email: normalizedEmail,
      project_id: projectId,
      name: project.name ?? null,
      type: project.type ?? null,
      desc: project.desc ?? project.description ?? null, // يدعم الحالتين لضمان عدم حدوث خطأ
      status: project.status ?? 'جديد',
      created_at: project.createdAt ? new Date(project.createdAt).toISOString() : new Date().toISOString(),
      updated_at: new Date().toISOString(),
      raw_data: JSON.stringify(project),
    };
  });

  const { data, error } = await supabase.from('user_projects').upsert(records, { onConflict: 'project_id' });
  if (error) {
    console.error('Supabase save user projects error:', error);
    return { success: false, error };
  }

  return { success: true, data };
}

export async function saveUserProject(uid, project, email) {
  if (!uid || !project || typeof email !== 'string' || !email.trim()) {
    return { success: false, error: new Error('Missing uid, project, or email') };
  }

  const result = await saveUserProjects(uid, [project], email);
  return result;
}

export async function deleteUserProject(email, projectId) {
  if (typeof email !== 'string' || !email.trim() || projectId === undefined || projectId === null) {
    return { success: false, error: new Error('Missing email or project id') };
  }

  const normalizedEmail = email.trim();
  const normalizedProjectId = String(projectId);

  const { error: imageError } = await supabase
    .from('card_images')
    .delete()
    .eq('email', normalizedEmail)
    .eq('project_id', normalizedProjectId);

  if (imageError) {
    console.error('Supabase delete project card images error:', imageError);
    return { success: false, error: imageError };
  }

  const { data, error } = await supabase
    .from('user_projects')
    .delete()
    .eq('email', normalizedEmail)
    .eq('project_id', normalizedProjectId);

  if (error) {
    console.error('Supabase delete user project error:', error);
    return { success: false, error };
  }

  return { success: true, data };
}

export async function updateUserProjectImage(email, projectId, imageUrl) {
  if (typeof email !== 'string' || !email.trim() || projectId === undefined || projectId === null || !imageUrl) {
    return { success: false, error: new Error('Missing email, project id, or image URL') };
  }

  const { data, error } = await supabase
    .from('user_projects')
    .update({ image_url: imageUrl })
    .eq('email', email.trim())
    .eq('project_id', String(projectId));

  if (error) {
    console.error('Supabase update project image error:', error);
    return { success: false, error };
  }

  return { success: true, data };
}

export async function saveCardImageRecord({ email, projectId, imageUrl, projectName = null, metadata = {} }) {
  if (typeof email !== 'string' || !email.trim() || projectId === undefined || projectId === null || !imageUrl) {
    return { success: false, error: new Error('Missing email, project id, or image URL') };
  }

  const { data, error } = await supabase.from('card_images').insert([{
    email: email.trim(),
    project_id: String(projectId),
    project_name: projectName,
    image_url: imageUrl,
    image_type: 'card',
    source: 'imgbb',
    metadata,
  }]);

  if (error) {
    console.error('Supabase save card image error:', error);
    return { success: false, error };
  }

  return { success: true, data };
}

export async function fetchLatestCardImages(email) {
  if (typeof email !== 'string' || !email.trim()) {
    return { success: false, data: [], error: new Error('Missing email') };
  }

  const { data, error } = await supabase
    .from('card_images')
    .select('project_id, image_url, created_at')
    .eq('email', email.trim())
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Supabase fetch card images error:', error);
    return { success: false, data: [], error };
  }

  const latestByProject = new Map();
  (data || []).forEach((image) => {
    if (!latestByProject.has(String(image.project_id))) {
      latestByProject.set(String(image.project_id), image);
    }
  });
  return { success: true, data: Array.from(latestByProject.values()) };
}

export async function fetchLatestCardImage(projectId, projectName = null) {
  if (projectId === undefined || projectId === null) {
    return { success: false, data: null, error: new Error('Missing project id') };
  }

  const { data: idData, error: idError } = await supabase
    .from('card_images')
    .select('project_id, project_name, image_url, created_at')
    .eq('project_id', String(projectId))
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (idError) {
    console.error('Supabase fetch project card image error:', idError);
    return { success: false, data: null, error: idError };
  }
  if (idData) return { success: true, data: idData };

  if (projectName) {
    const { data: nameData, error: nameError } = await supabase
      .from('card_images')
      .select('project_id, project_name, image_url, created_at')
      .ilike('project_name', String(projectName).trim())
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    if (nameError) {
      console.error('Supabase fetch project card image by name error:', nameError);
      return { success: false, data: null, error: nameError };
    }
    return { success: true, data: nameData };
  }

  return { success: true, data: null };
}

