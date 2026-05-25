
import React, { useState, useEffect } from 'react';
import { Bluetooth, Plus, Trash2, Edit2, Check, X, Smartphone } from 'lucide-react';
import { BluetoothDevice, getBluetoothDevices, addBluetoothDevice, updateBluetoothDeviceName, deleteBluetoothDevice } from '../services/focoFlowService';

export const BluetoothPanel: React.FC<{ userId: string }> = ({ userId }) => {
    const [devices, setDevices] = useState<BluetoothDevice[]>([]);
    const [isEditing, setIsEditing] = useState<string | null>(null);
    const [editName, setEditName] = useState('');

    useEffect(() => {
        setDevices(getBluetoothDevices());
        const handleUpdate = () => setDevices(getBluetoothDevices());
        window.addEventListener('focoflow_data_updated', handleUpdate);
        return () => window.removeEventListener('focoflow_data_updated', handleUpdate);
    }, []);

    const handleAddDevice = async () => {
        try {
            // Web Bluetooth API placeholder
            const device = await (navigator as any).bluetooth.requestDevice({
                acceptAllDevices: true
            });
            addBluetoothDevice(device.name || 'Novo Dispositivo', device.name || 'Dispositivo', device.id);
            setDevices(getBluetoothDevices());
        } catch (err) {
            console.error('Erro ao parear Bluetooth:', err);
        }
    };

    const handleRename = (id: string, name: string) => {
        updateBluetoothDeviceName(id, name);
        setIsEditing(null);
        setDevices(getBluetoothDevices());
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-bold text-white mb-1">Gerenciamento Bluetooth</h2>
                    <p className="text-sm text-slate-400">Conecte e gerencie seus dispositivos próximos.</p>
                </div>
                <button 
                    onClick={handleAddDevice}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition"
                >
                    <Plus className="w-4 h-4" />
                    Parear Novo
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {devices.map(device => (
                    <div key={device.id} className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex items-center justify-between group">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-blue-900/30 text-blue-400 rounded-full flex items-center justify-center">
                                <Smartphone className="w-5 h-5" />
                            </div>
                            {isEditing === device.id ? (
                                <input 
                                    className="bg-slate-800 border-none text-white px-2 py-1 rounded"
                                    value={editName}
                                    onChange={(e) => setEditName(e.target.value)}
                                    onBlur={() => handleRename(device.id, editName)}
                                />
                            ) : (
                                <div>
                                    <h4 className="text-white font-medium">{device.name}</h4>
                                    <p className="text-xs text-slate-500">{device.originalName}</p>
                                </div>
                            )}
                        </div>
                        <div className="flex items-center gap-2">
                            {isEditing === device.id ? (
                                <button onClick={() => handleRename(device.id, editName)}><Check className="w-4 h-4 text-green-400" /></button>
                            ) : (
                                <button onClick={() => { setIsEditing(device.id); setEditName(device.name); }}><Edit2 className="w-4 h-4 text-slate-400 hover:text-white" /></button>
                            )}
                            <button onClick={() => deleteBluetoothDevice(device.id)}><Trash2 className="w-4 h-4 text-slate-400 hover:text-red-400" /></button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
