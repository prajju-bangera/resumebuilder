export default function Button({ variant = 'default', size = 'md', children, ...props }) {
  const classes = ['btn']
  if (variant === 'primary') classes.push('btn-primary')
  if (variant === 'ghost') classes.push('btn-ghost')
  if (variant === 'icon') classes.push('btn-icon')
  return (
    <button className={classes.join(' ')} {...props}>
      {children}
    </button>
  )
}


