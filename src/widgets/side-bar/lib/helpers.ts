import { MenuItem } from 'primereact/menuitem';
import { NavigateFunction } from 'react-router-dom';

interface ExtendedItemProps extends MenuItem {
  to?: string;
}

type OptionsType = ExtendedItemProps;

type getOptionsModelProps = {
  options: OptionsType[];
  navigate: NavigateFunction;
};

export const getOptionsModel = ({ options, navigate }: getOptionsModelProps) =>
  options.map((option) => {
    if (option.items) {
      return {
        ...option,
        items: option.items.map((item) => {
          const itemAddress = (item as ExtendedItemProps).to;
          return {
            ...item,
            command: itemAddress ? () => navigate(itemAddress) : () => {},
          };
        }),
      };
    } else {
      const optionAddress = option.to;
      return {
        ...option,
        command: optionAddress ? () => navigate(optionAddress) : () => {},
      };
    }
  });
