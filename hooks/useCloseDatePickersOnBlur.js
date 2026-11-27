import { useEffect } from 'react'

export default function useCloseDatePickersOnBlur(navigation, ...setters) {
  useEffect(() => {
    return navigation.addListener('blur', () => {
      setters.forEach(setShowPicker => setShowPicker(false))
    })
    // State setters are stable; navigation owns the listener lifecycle.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigation])
}
