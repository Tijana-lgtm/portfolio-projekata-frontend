import axiosConfig from '../../../core/axiosConfig';

export const getProjectsByUser = async (userId, skillId) => {

  let url = `/projects/users/${userId}`;
  if (skillId) url += `?skillId=${skillId}`;
  const response = await axiosConfig.get (url);
  return response.data;
};

export const getMyProjects = async () => {
  const response = await axiosConfig.get('/projects/mine');
  return response.data;
};

export const createProject = async (dto) => {
  const response = await axiosConfig.post('/projects', dto);
  return response.data;
};

export const updateProject = async (id, dto) => {
  const response = await axiosConfig.put(`/projects/${id}`, dto);
  return response.data;
};

export const deleteProject = async (id) => {
  const response = await axiosConfig.delete(`/projects/${id}`);
  return response.data;
};

export const startProject = async (id) => {
  const response = await axiosConfig.put (`/projects/${id}/start`);
  return response.data;
};

export const completeProject = async (id) => {
  const response = await axiosConfig.put (`/projects/${id}/complete`);
  return response.data;
};

export const resetProject = async (id) => {
  const response = await axiosConfig.put(`/projects/${id}/reset`);
  return response.data;
};

export const getSkills = async () => {
  const response = await axiosConfig.get ('/skills');
  return response.data;
}

export const addSkillToProject = async (projectId, dto) => {
  const response = await axiosConfig.post (`/projects/${projectId}/skills`, dto);
  return response.data;
}
