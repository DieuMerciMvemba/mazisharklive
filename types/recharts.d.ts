import 'recharts';

declare module 'recharts' {
  // Redéclarer les types pour les composants problématiques
  export interface LineProps {
    // Propriétés spécifiques à Line
    type?: 'basis' | 'basisClosed' | 'basisOpen' | 'linear' | 'linearClosed' | 'natural' | 'monotoneX' | 'monotoneY' | 'monotone' | 'step' | 'stepBefore' | 'stepAfter';
    dataKey?: string | number | ((data: any) => any);
    dot?: boolean | any;
    // Autres propriétés nécessaires
    [key: string]: any;
  }

  export interface TooltipProps {
    // Propriétés spécifiques à Tooltip
    animationEasing?: string;
    // Autres propriétés nécessaires
    [key: string]: any;
  }
}
