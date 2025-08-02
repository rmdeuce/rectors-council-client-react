export const classNames = (mainClass: string, mods: Mods, additionalClasses: string[]): string => {
    return [
        mainClass,
        ...additionalClasses,
        ...Object.entries(mods)
            .filter(([className, isUse]) => Boolean(isUse))
            .map(([className, value]) => className)
    ].join(' ');
}

type Mods = Record<string, boolean | string>