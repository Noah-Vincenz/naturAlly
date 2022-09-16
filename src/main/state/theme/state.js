import {DarkTheme} from '../../util/theme/Themes';

interface ThemeState {
  theme: Object,
  color: String,
}

const ThemeInitialState: ThemeState = {
  theme: DarkTheme,
  color: DarkTheme.ORANGE_SUN,
};

export {ThemeInitialState};
