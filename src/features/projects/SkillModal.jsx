import React, {useState, useEffect} from 'react';
import {getSkills} from './services/projectService';

const SkillModal = ({onSave, onClose}) => {
    const [skills, setSkills] = useState ([]);
    const [skillId, setSkillId] = useState ('');
    const [description, setDescription] = useState ('');

    useEffect (() => {
        const fetchSkills = async () => {
            const data = await getSkills();
            setSkills(data);
        };
        fetchSkills ();
    }, []);
  const handleSave = () => {
    if (!skillId) return;
    onSave({ skillId: Number(skillId), description });
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Dodaj vestinu</h3>

        <select value={skillId} onChange={(e) => setSkillId(e.target.value)}>
          <option value="">-- izaberi vestinu --</option>
          {skills.map(s => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>

        <textarea
          rows={4}
          placeholder="Obrazlozenje"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <div className="form-actions-row">
          <button className="btn btn-primary" onClick={handleSave}>Sacuvaj</button>
          <button className="btn btn-secondary" onClick={onClose}>Otkazi</button>
        </div>
      </div>
    </div>
  );
};

export default SkillModal;