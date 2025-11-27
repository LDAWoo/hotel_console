import { React } from 'react';

interface Dimension {
  width: number | undefined;
  height: number | undefined;
}

export const useDimensions = (ref: { current: HTMLElement | null }): Dimension => {
  const [dimensions, setDimensions] = React.useState<Dimension>({
    width: 0,
    height: 0,
  });

  const handleDimensions = React.useCallback(() => {
    const element = ref.current && ref.current.getBoundingClientRect();
    setDimensions({ width: element?.width, height: element?.height });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref.current]);

  React.useEffect(() => {
    const id = setInterval(() => {
      handleDimensions();
    }, 1000);

    return () => {
      clearInterval(id);
    };
  }, [handleDimensions]);

  React.useEffect(() => {
    handleDimensions();

    window.addEventListener('resize', handleDimensions);

    return () => {
      window.removeEventListener('resize', handleDimensions);
    };
  }, [handleDimensions]);

  return { width: dimensions.width, height: dimensions.height };
};
