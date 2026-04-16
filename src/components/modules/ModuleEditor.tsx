"use client";
import type { ModuleDetail } from "../../types/modules/index";
import { useState } from "react";
import { IoMdAdd } from "react-icons/io";
import { getModulesByClass } from "@/actions/server/modules";
import { deleteModuleCascade } from "@/actions/server/modules/deleteModuleCascade";
import { updateModule } from "@/actions/server/modules/updateModule";
import { DATE_FORMAT } from "@/constants";
import { DatePicker, Input, ManagerButton, Modal } from "../basics";
import { Table } from "../basics/Table";

export type ModuleEditorProps = {
  classId?: string;
  onChange?: () => void;
};

export function ModuleEditor({ classId, onChange }: ModuleEditorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [deleteModuleId, setDeleteModuleId] = useState<string | null>(null);
  const [selectedModule, setSelectedModule] = useState<ModuleDetail | null>(
    null
  );
  const [moduleList, setModuleList] = useState<ModuleDetail[]>([]);

  const fetchModules = async () => {
    try {
      if (!classId) {
        return;
      }
      const res = await getModulesByClass(classId);
      console.log("Fetched modules:", res.data);
      setModuleList(res.data.content || []);
    } catch (error) {
      console.error("Failed to fetch modules:", error);
    }
  };

  const updateModuleHandler = async (module: ModuleDetail) => {
    try {
      const res = await updateModule(module.id, {
        name: module.name,
        startedAt: module.startedAt,
        endedAt: module.endedAt,
        isHidden: module.isHidden,
      });
      console.log("Module updated:", res.data);
    } catch (error) {
      console.error("Failed to update module:", error);
    }
  };

  return (
    <div>
      <ManagerButton
        content="Edit Module"
        onClick={() => {
          fetchModules();
          setIsOpen(true);
        }}
        icon={<IoMdAdd />}
      />
      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        parentClassName="max-h-[500px]"
        dialogPanelClassName="md:w-full aspect-video"
        containerClassName="w-10/12 xl:w-8/12"
        title="Module Editor"
      >
        {moduleList.length > 0 && (
          <Table
            data={moduleList.map(module => ({
              name: module.name,
              startedAt: module.startedAt,
              endedAt: module.endedAt,
              action: (
                <div className="flex gap-2">
                  <button
                    type="button"
                    className="rounded-lg bg-amberGold p-1 px-2 duration-200 hover:scale-105"
                    onClick={() => {
                      setSelectedModule(module);
                    }}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="rounded-lg bg-amberGold p-1 px-2 duration-200 hover:scale-105"
                    onClick={() => {
                      setDeleteModuleId(module.id);
                    }}
                  >
                    Delete
                  </button>
                </div>
              ),
            }))}
          />
        )}
      </Modal>
      <Modal
        isOpen={deleteModuleId !== null}
        onClose={() => setDeleteModuleId(null)}
        parentClassName="max-h-[300px]"
        dialogPanelClassName="md:w-full"
        containerClassName="w-10/12 xl:w-4/12"
        title="Confirm Delete Module"
      >
        <div className="flex flex-col gap-4">
          <span>Are you sure you want to delete this module?</span>
          <div className="flex gap-4">
            <button
              type="button"
              className="w-full rounded-lg bg-amberGold px-4 text-white"
              onClick={async () => {
                if (deleteModuleId) {
                  await deleteModuleCascade(deleteModuleId);
                  setDeleteModuleId(null);
                  fetchModules();
                  onChange?.();
                }
              }}
            >
              Delete
            </button>
            <button
              type="button"
              className="w-full rounded-lg bg-gray-300 p-2 px-4"
              onClick={() => setDeleteModuleId(null)}
            >
              Cancel
            </button>
          </div>
        </div>
      </Modal>
      <Modal
        isOpen={selectedModule !== null}
        onClose={() => setSelectedModule(null)}
        parentClassName="max-h-[500px]"
        dialogPanelClassName="md:w-full aspect-video"
        containerClassName="w-10/12 xl:w-8/12"
        title="Edit Module"
      >
        {selectedModule && (
          <div className="flex flex-col gap-4">
            <span>Module Name:</span>
            <Input
              value={selectedModule.name}
              onChange={e =>
                setSelectedModule({
                  ...selectedModule,
                  name: e.target.value,
                })}
              placeholder="Module Name"
            />
            <div className="flex items-center gap-2">
              Hidden
              <input
                type="checkbox"
                className="size-4 rounded-md border border-gray-300"
                checked={selectedModule.isHidden}
                onChange={e =>
                  setSelectedModule({
                    ...selectedModule,
                    isHidden: e.target.checked,
                  })}
              />
            </div>
            <span>Start Date:</span>
            <DatePicker
              value={selectedModule.startedAt.toString()}
              dateFormat={DATE_FORMAT.DMY_SPLIT_HM}
              onChange={date =>
                setSelectedModule({
                  ...selectedModule,
                  startedAt: date
                    ? date.toISOString()
                    : selectedModule.startedAt,
                })}
            />
            <span>End Date:</span>
            <DatePicker
              value={selectedModule.endedAt.toString()}
              dateFormat={DATE_FORMAT.DMY_SPLIT_HM}
              onChange={date =>
                setSelectedModule({
                  ...selectedModule,
                  endedAt: date ? date.toISOString() : selectedModule.endedAt,
                })}
            />
            <button
              type="button"
              className="mt-4 rounded-lg bg-amberGold p-2 px-4 text-white"
              onClick={async () => {
                if (selectedModule) {
                  await updateModuleHandler(selectedModule);
                  setSelectedModule(null);
                  fetchModules();
                  onChange?.();
                }
              }}
            >
              Save Changes
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
}
