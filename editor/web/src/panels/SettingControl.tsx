import type { SettingValue } from '../../../shared/plan';
import type { EntityState, SensorSetting } from '../../../shared/protocol';
import { NumberField, SelectField, Toggle } from './controls';

/** The right field for a setting of a sensor. `entity` only tells what is possible. */
export const SettingControl = ({ setting, entity, value, disabled, onSave }: {
  setting: SensorSetting;
  entity: EntityState | undefined;
  value: SettingValue | null;
  disabled?: boolean;
  onSave: (value: SettingValue) => void | Promise<unknown>;
}) => {
  switch (setting.control) {
    case 'number':
      return (
        <NumberField
          label={setting.label}
          value={Number(value) || 0}
          unit={entity?.unit ?? ''}
          min={entity?.min}
          max={entity?.max}
          step={entity?.step}
          decimals={(entity?.step ?? 1) < 1 ? 2 : 0}
          disabled={disabled}
          onSave={onSave}
        />
      );
    case 'select': {
      const current = String(value ?? '');
      const options = entity?.options ?? [];
      return (
        <SelectField
          label={setting.label}
          value={current}
          options={(options.includes(current) ? options : [current, ...options]).map((o) => ({ value: o, label: o }))}
          disabled={disabled}
          onChange={onSave}
        />
      );
    }
    case 'button':
      return (
        <button type="button" disabled={disabled} onClick={() => onSave(true)}>
          {setting.label}
        </button>
      );
    default:
      return <Toggle label={setting.label} hint={setting.description} checked={value === true} disabled={disabled} onChange={onSave} />;
  }
};
